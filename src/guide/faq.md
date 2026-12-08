---
title: 常见问题
icon: question
---

# 常见问题

按现象查找。使用者问题见「账号与登录」，运维问题见「数据库与部署」。

## 账号与登录

### 超管密码忘了怎么办？

三种方式，按优先级：

1. **自助重置**：登录页「忘记密码」，通过已绑定邮箱接收验证码重置；
2. **他人重置**：另一位超管在「用户管理 → 管理员」中重置该账号密码；
3. **数据库直改**（最后的手段）：用 bcrypt 生成新哈希后在 PostgreSQL 主库执行：

   ```sql
   UPDATE admins SET password_hash = '<bcrypt 哈希>', must_change_password = 1
   WHERE username = 'admin' AND school_id IS NULL;
   ```

   ::: warning
   不要直接把 `password_hash` 改成明文密码，系统只接受 bcrypt 哈希。
   :::

### 登录后立刻跳到「修改密码」页？

说明该账号使用默认密码或刚被重置（数据库里 `must_change_password = 1`）。修改一次密码后即可正常使用。

### 收不到邮件验证码？

依次检查：

1. 「系统设置 → 邮件服务」里服务是否启用、SMTP  host/port/secure 是否正确；
2. 发件邮箱是否有权限发送（Resend 需已验证域名）；
3. 垃圾邮件箱；
4. 邮箱是否已被其他账号绑定（唯一约束会拒绝重复绑定）。

### 整页刷新后跳回登录页？

v0.3.3 已修复。若仍出现，检查 `NUXT_SESSION_PASSWORD` 是否在**运行环境**设置，且前后重启保持一致。

## 数据库与部署

### 数据存在哪里？

v0.3.3 起全部在 PostgreSQL：

- 主库 `classfire`：学校、管理员、公告、API 凭证、系统设置；
- 每校一个库 `classfire_school_<id>`：年级、班级、学生、积分、座位。

旧的 `data/*.db` 文件不再被使用，可作为历史快照保留。

### 怎么备份？

推荐 `pg_dump`（见 [部署指南 - 数据库备份与恢复](./deploy.md#数据库备份与恢复)）；也可以用系统管理界面的「整机备份」导出 JSON 逻辑 dump。

### 不同学校之间会串数据吗？

不会。学校库在物理上就是不同的 PostgreSQL 数据库，应用层按 `schoolId` 强制路由，低级别管理员无法越权访问其他学校数据。详见 [数据模型](./data-model.md)。

### 为什么新增学校失败？

运行账号需要 `CREATEDB` 权限：

```sql
ALTER USER <user> CREATEDB;
```

### 从 v0.3.2 升级，旧数据怎么办？

使用迁移脚本把 SQLite 数据导入 PostgreSQL，见 [PostgreSQL 迁移](./postgres-migration.md)。**迁移前务必保留旧 `data/` 目录备份**。

### 支持哪些数据库？

v0.3.3 只支持 PostgreSQL（≥ 13）。早期版本使用 SQLite，v0.3.3 起已完全切换。

## 权限与功能

### 年级没有管理员，为什么超管不能「进入组织」？

v0.3.3 起进入组织采用**严格层级匹配**：年级必须有年级管理员才能进入，不再回退到学校管理员。这是为了避免以更大的权限范围操作。请先在「用户管理 → 管理员」中为该年级创建管理员。

### 「进入组织」后怎么退出？

顶部导航会常驻显示「退出模拟」按钮，点击即可恢复超管身份。

### 学生积分为什么不对？

积分由 `score_logs` 明细汇总得出。先查「积分记录」筛选该学生，确认是否有误加/误减或撤销记录；再在「学生详情」里看 `totalScore` 汇总值。

### 座位表能自动排座吗？

可以按配置的分组数、行列数、过道生成空座位布局，然后拖拽绑定学生；系统不做自动排座算法。

## 错误速查

| 报错 / 现象 | 原因 | 处理 |
| --- | --- | --- |
| `permission denied to create database` | 数据库账号无 `CREATEDB` | 勾选权限 |
| `column must appear in GROUP BY` | 自定义 SQL 不满足 PG 严格校验 | 把 JOIN 出的列加进 GROUP BY |
| `function date(...) does not exist` | SQLite 函数残留 | 改 `substr(created_at, 1, 10)` |
| `no parameter $1` | 原生 SQL 用了 `$1` 但没传参，或参数形态不对 | 用 `?` 占位符 + args 数组 |
| `database is locked` | 旧版 SQLite 遗留现象 | v0.3.3 不会出现；检查是否还在跑旧进程 |
| `Internal Server Error` 且日志有 `42P01` | 表不存在 | 重启服务触发建表，或检查 `PGDATABASE` 是否指向正确库 |

还是解决不了？带上**完整报错堆栈**（不要只截图最后一行）到 [GitHub Issues](https://github.com/QianKunBoss/ClassFire/issues) 反馈。
