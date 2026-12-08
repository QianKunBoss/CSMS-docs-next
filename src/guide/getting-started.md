---
title: 本地快速开始
icon: rocket
---

# 本地快速开始

本页帮助你在自己电脑上把 ClassFire 跑起来。全程只需要终端，不需要图形化数据库工具。

## 环境要求

| 依赖 | 版本 | 说明 |
| --- | --- | --- |
| Node.js | ≥ 20（推荐 22+） | 运行与构建 |
| npm / pnpm | 任一 | 安装依赖（仓库锁 pnpm 9.9.0） |
| PostgreSQL | ≥ 13（推荐 16+） | 需要 `CREATEDB` 权限 |
| Git | 任意 | 拉取源码 |

::: tip Windows 用户
Windows 11 + PowerShell 即可。若已安装 PostgreSQL 桌面版，注意端口默认是 `5432`；如果你用的是自定义端口（例如 `15432`），下面配置里改掉即可。
:::

## 1. 获取源码

```bash
git clone https://github.com/QianKunBoss/ClassFire.git
cd ClassFire
```

## 2. 准备 PostgreSQL

用管理员账号连接 PostgreSQL，执行一次：

```sql
CREATE USER classfire WITH PASSWORD '请换成强密码';
CREATE DATABASE classfire OWNER classfire;
ALTER USER classfire CREATEDB;   -- 新增学校时要自动建库
```

> 不需要手动建任何业务表，服务启动时会自动创建。

## 3. 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env`：

```dotenv
# 会话密钥：必须 32 字符以上随机值
NUXT_SESSION_PASSWORD=用命令生成一段随机十六进制字符串

# PostgreSQL
PGHOST=127.0.0.1
PGPORT=5432
PGUSER=classfire
PGPASSWORD=请换成强密码
PGDATABASE=classfire
PG_POOL_MAX=8

TZ=Asia/Shanghai
```

生成会话密钥：

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

::: warning 两个必填项
- `NUXT_SESSION_PASSWORD`：不设置或太短，服务会拒绝启动。
- `PGPASSWORD` / 连接信息：连接失败会在启动时直接报错，检查端口与账号权限。
:::

## 4. 安装依赖并启动

```bash
npm install
npm run dev
```

默认监听 `http://localhost:3000`。首次启动日志里应该看到：

```text
[ClassFire] 主库初始化完成
[ClassFire][pg] 学校库就绪：成功 0，失败 0
```

访问首页，用初始超管登录：

- 用户名：`admin`
- 密码：`admin123`
- 首次登录会**强制修改密码**，并提示绑定邮箱（若系统已配置邮件服务）

## 5. 验证数据库

用任意 PostgreSQL 客户端连上 `classfire` 库，应能看到：

```sql
SELECT username, role FROM admins;
-- admin | super_admin

SELECT COUNT(*) FROM system_settings;
-- 14
```

新增学校后，会自动多出一个 `classfire_school_<id>` 数据库。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 开发模式（默认 3000 端口） |
| `npm run build` | 生产构建，产物在 `.output/` |
| `npm run preview` | 预览构建产物 |
| `npm run db:generate` | 根据 drizzle schema 生成迁移文件（一般不需要） |
| `npm run db:studio` | 打开 Drizzle Studio 浏览数据 |
| `node --env-file=.env .output/server/index.mjs` | 运行生产产物（**构建产物不会自动读 `.env`**） |

## 生产构建

```bash
npm run build
node --env-file=.env .output/server/index.mjs
```

> 生产构建的多种部署方式与备份策略见 [部署指南](./deploy.md)。
> 从旧版 SQLite 数据迁移见 [PostgreSQL 迁移](./postgres-migration.md)。
