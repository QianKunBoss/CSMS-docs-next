---
title: PostgreSQL 迁移
icon: database
---

# PostgreSQL 迁移（v0.3.2 → v0.3.3）

v0.3.3 把数据库从 SQLite（`@libsql/client`）整体迁移到 PostgreSQL。这篇文档面向**从旧版升级的运维人员**。

## 变更概览

| 项目 | v0.3.2 | v0.3.3 |
| --- | --- | --- |
| 数据库文件 | `data/classfire.db`、`data/schools/<id>.db` | PostgreSQL 数据库 `classfire`、`classfire_school_<id>` |
| 连接配置 | 无 | `PGHOST/PGPORT/PGUSER/PGPASSWORD/PGDATABASE` |
| 备份 | 复制 `.db` 文件 | 逻辑 dump（JSON） |
| 新增学校 | 创建 `.db` 文件 | `CREATE DATABASE` |
| 删除学校（含数据） | 删除 `.db` 文件 | `DROP DATABASE ... WITH (FORCE)` |

应用侧加了兼容层，绝大多数业务代码无需改动；详见 [架构总览](./architecture.md#postgresql-兼容层为什么业务代码几乎没改)。

## 迁移前准备

1. **准备 PostgreSQL**（≥ 13），并创建运行账号：

   ```sql
   CREATE USER classfire WITH PASSWORD '强密码';
   ALTER USER classfire CREATEDB;
   ```

2. **下载生产数据**（从旧服务器）：

   ```text
   data/
   ├─ classfire.db
   ├─ classfire.db-wal       ← 重要：包含未合并到主文件的数据
   ├─ classfire.db-shm
   └─ schools/
       ├─ 1.db
       ├─ 2.db
       └─ …
   ```

   ::: warning 必须一起下载 `-wal` 文件
   只拷贝 `.db` 可能丢失最近的写入。把整个 `data/` 目录一起打包，并在**停止旧服务后**拷贝。
   :::

3. **配置 `.env`**：

   ```dotenv
   PGHOST=127.0.0.1
   PGPORT=5432
   PGUSER=classfire
   PGPASSWORD=强密码
   PGDATABASE=classfire
   ```

## 执行迁移

```bash
node --experimental-strip-types scripts/migrate-sqlite-to-pg.mjs /path/to/data
```

其中 `/path/to/data` 是包含 `classfire.db` 与 `schools/` 的目录。

脚本会依次：

```mermaid
flowchart LR
    A[读取 SQLite] --> B[建库 / 建表]
    B --> C[TRUNCATE 目标表]
    C --> D[逐表插入数据]
    D --> E[重置 serial 序列]
    E --> F[逐表行数校验]
```

**可以重复执行**：每次都会先清空目标表再重灌，不会产生重复数据。

## 脚本输出示例

```text
=== 主库 (classfire) ===
  + 创建数据库 classfire
  + schools: 4 行
  + admins: 5 行
  + api_audit_logs: 59 行
  迁移完成：105 行，行数校验 全部一致

=== 学校 1 (classfire_school_1) ===
  + 创建数据库 classfire_school_1
  + grades: 1 行
  + classes: 1 行
  + users: 5 行
  - seat_data: 0 行（忽略列 username）
  迁移完成：7 行，行数校验 全部一致
```

`忽略列` 是源库中已被代码废弃的历史字段（如 `seat_data.username`），不会进入新库，属于预期行为。

## 迁移后验证

1. 启动新版本：

   ```bash
   npm install
   npm run build
   node --env-file=.env .output/server/index.mjs
   ```

2. 启动日志应包含：

   ```text
   [ClassFire] 主库初始化完成
   [ClassFire][pg] 学校库就绪：成功 N，失败 0
   ```

3. 登录超管，检查：
   - 学校数量与旧版一致
   - 管理员 / 学生账号数量一致
   - 积分记录与趋势图正常
   - 「系统管理 → 概览」两个视图都能打开

## 常见问题

**Q：报错 `permission denied to create database`**
A：运行账号缺少 `CREATEDB` 权限，执行 `ALTER USER <user> CREATEDB;`。

**Q：学校数据没迁过来**
A：检查源目录下 `schools/<id>.db` 的文件名必须是纯数字 `.db`，且要先停旧服务确保 WAL 已合并。

**Q：迁移后新增学生报主键冲突**
A：序列没校准。脚本会自动 `setval`，若手动改过数据，可自行执行：

```sql
SELECT setval(pg_get_serial_sequence('users','id'), COALESCE(MAX(id),1), MAX(id) IS NOT NULL) FROM users;
```

**Q：还能回退到 SQLite 吗？**
A：代码已完全切换到 PostgreSQL。回退需要使用 `git checkout` 到 v0.3.2 之前的提交，并用迁移前的 `data/` 目录恢复。因此**迁移前务必保留旧数据备份**。

**Q：为什么不用 `npm run db:migrate`？**
A：v0.3.3 的建表由 `server/database/ddl.ts` 在服务启动时幂等完成，`db:migrate` 不是迁移路径。
