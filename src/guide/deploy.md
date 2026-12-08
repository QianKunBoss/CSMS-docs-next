---
title: 部署指南
icon: server
---

# 部署指南

本章介绍 ClassFire v0.3.3（PostgreSQL 版）的生产部署方式。

## 部署架构

```text
用户 ──▶ Nginx (:80/:443) ──▶ Nuxt Server (:3000) ──▶ PostgreSQL
        HTTPS 终止 / 静态缓存    单进程 / 多进程均可      主库 + 每校一个库
```

选型说明：

- **PostgreSQL** 负责持久化；主库存平台数据，每校一个独立数据库。
- 应用无状态：会话密钥与数据库连接都来自环境变量，因此**可以按需要多进程运行**（不像 SQLite 时代必须单进程）。
- **Nginx** 负责 HTTPS 终止、静态资源缓存、压缩与安全响应头。

## 环境变量（所有方案通用）

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `NUXT_SESSION_PASSWORD` | ✅ | Session 加密密钥，运行期实时生效；`openssl rand -hex 32` 生成 |
| `PGHOST` | ✅ | PostgreSQL 地址 |
| `PGPORT` | ✅ | PostgreSQL 端口（默认 5432） |
| `PGUSER` | ✅ | 数据库账号，需有 `CREATEDB` 权限 |
| `PGPASSWORD` | ✅ | 数据库密码 |
| `PGDATABASE` | ✅ | 主库名，默认 `classfire` |
| `PG_POOL_MAX` | ⚪ | 每库连接池上限，默认 8 |
| `HOST` / `PORT` | ⚪ | 监听地址与端口，默认 `::` / `3000` |
| `TZ` | ⚪ | 时区，建议 `Asia/Shanghai` |

::: warning 构建产物不读 .env
`node .output/server/index.mjs` 不会自动加载 `.env` 文件。请用 `node --env-file=.env .output/server/index.mjs`，或在 PM2 / Docker / systemd 中直接注入环境变量。
:::

## 方案一：Docker Compose（推荐）

```bash
docker compose up -d --build
docker compose logs -f classfire
```

- 应用端口 `3000`，Nginx 端口 `80 / 443`。
- 将 `PGHOST` 指向 PostgreSQL 服务（同 compose 网络内用服务名）。
- **不再需要挂载 `data/` 卷**；持久化交给 PostgreSQL 的数据卷。
- HTTPS 证书配置见 `deploy/nginx/`。

## 方案二：PM2（单机）

```bash
npm install
npm run build
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

`ecosystem.config.cjs` 示例：

```js
module.exports = {
  apps: [{
    name: 'classfire',
    script: '.output/server/index.mjs',
    exec_mode: 'fork',
    instances: 2,
    env: {
      NUXT_SESSION_PASSWORD: process.env.NUXT_SESSION_PASSWORD,
      PGHOST: process.env.PGHOST,
      PGPORT: process.env.PGPORT,
      PGUSER: process.env.PGUSER,
      PGPASSWORD: process.env.PGPASSWORD,
      PGDATABASE: process.env.PGDATABASE,
    },
  }],
};
```

> 不要把密钥写进文件提交到仓库；用 `.env` + `dotenv` 或系统环境变量注入。

## 方案三：Windows 服务

```powershell
npm i -g pm2
npm install
npm run build
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup windows
netsh advfirewall firewall add rule name="ClassFire" dir=in action=allow protocol=TCP localport=3000
```

## 方案四：宝塔面板

1. 安装 **PM2 管理器**、**Nginx** 与 **PostgreSQL**。
2. 上传项目到 `/www/wwwroot/classfire`，执行 `npm install && npm run build`。
3. 在 PM2 管理器中启动 `.output/server/index.mjs`，并配置上述环境变量。
4. 添加站点，反向代理到 `http://127.0.0.1:3000`，申请 Let's Encrypt 证书。
5. 数据库账号需开启 `CREATEDB`。

## 数据库备份与恢复

### 逻辑备份（推荐）

```bash
# 主库
pg_dump -h $PGHOST -p $PGPORT -U $PGUSER -Fc $PGDATABASE > backup/classfire.dump

# 所有学校库
psql -h $PGHOST -p $PGPORT -U $PGUSER -d $PGDATABASE -tAc \
  "SELECT name FROM schools" | while read sid; do
  pg_dump -h $PGHOST -p $PGPORT -U $PGUSER -Fc "${PGDATABASE}_school_${sid}" \
    > "backup/school_${sid}.dump"
done
```

### 应用层备份

系统管理界面提供「整机备份」，通过 `/api/data/backup` 导出 JSON 逻辑 dump，包含每张表的列名与全部行；恢复时会 `TRUNCATE ... RESTART IDENTITY CASCADE` 后重灌并重置序列。适合跨版本迁移与人工校验。

### 自动备份

```bash
# /etc/cron.d/classfire-backup
0 3 * * * root /usr/local/bin/classfire-backup.sh
```

脚本里调用上面的 `pg_dump`，并将产物同步到异地存储。

### 恢复

```bash
pg_restore -h $PGHOST -p $PGPORT -U $PGUSER -d $PGDATABASE --clean backup/classfire.dump
```

恢复前先停止应用，避免连接占用；恢复后重启。

## 常见问题排查

| 现象 | 可能原因 | 处理 |
| --- | --- | --- |
| 启动报 `permission denied to create database` | 账号缺少 `CREATEDB` | `ALTER USER <user> CREATEDB;` |
| 启动报连接失败 | 端口 / 账号 / 密码错误 | 用 `psql -h ... -U ... -d postgres` 验证 |
| 登录后跳回登录页 | `NUXT_SESSION_PASSWORD` 未设置或前后不一致 | 检查运行环境（而非仅构建时）的密钥 |
| 新增学校失败 | 无 `CREATEDB` 或库名冲突 | 检查权限与 `pg_database` |
| 积分统计报错 `column must appear in GROUP BY` | 自定义 SQL 不满足 PG 严格校验 | 把 JOIN 出的非聚合列加进 `GROUP BY` |
| `date()` 函数不存在 | SQLite 函数残留 | 改用 `substr(created_at, 1, 10)` |
| 主键冲突 | 序列未校准 | 用 `setval(pg_get_serial_sequence(...), MAX(id))` |

## 部署检查清单

- [ ] PostgreSQL ≥ 13 已运行，运行账号有 `CREATEDB`
- [ ] `NUXT_SESSION_PASSWORD` ≥ 32 字符且只在运行期注入
- [ ] 全部 `PG*` 环境变量已设置
- [ ] 已配置 HTTPS（PWA 与登录安全需要）
- [ ] 反向代理 `127.0.0.1:3000` 正常
- [ ] `pg_dump` 定时备份已配置并验证可恢复
- [ ] 防火墙放行对应端口

## 默认管理员

首次启动会自动创建超管 `admin / admin123`，**强制首次登录修改密码**。若遗忘超管密码，可通过登录页「忘记密码」邮箱验证码自助重置，或由其他超管在「用户管理 → 管理员」中重置。
