---
title: 数据模型
icon: database
---

# 数据模型

ClassFire 采用**多租户**架构：一套主库保存平台级数据，每所学校拥有独立的 PostgreSQL 数据库保存业务数据。两者通过学校 ID 关联，物理隔离、互不可见。

## 多租户结构

```text
PostgreSQL 实例
│
├─ classfire                     ← 主库（平台级）
│   ├─ schools                   学校清单（分库入口）
│   ├─ admins                    各级管理员
│   ├─ applications              入驻申请
│   ├─ announcements             公告
│   ├─ system_settings           系统设置
│   ├─ mail_services / templates 邮件配置与模板
│   ├─ api_tokens / api_audit_logs    开放 API 凭证与审计
│   └─ admin_impersonation_logs  进入组织审计
│
├─ classfire_school_1            ← 学校 1
│   ├─ grades / classes          年级 / 班级
│   ├─ users                     学生
│   ├─ score_logs                积分变动
│   ├─ score_templates           积分模板
│   ├─ seat_layout_config / seat_data  座位
│   └─ api_idempotency           开放 API 幂等键
│
├─ classfire_school_2            ← 学校 2（结构相同）
└─ …
```

- 库名规则：主库 `PGDATABASE`（默认 `classfire`），学校库 `${PGDATABASE}_school_<schoolId>`。
- 访问入口：`useMainDb()` / `getMainRawClient()`、`useSchoolDb(event, schoolId)` / `getSchoolRawClient(event, schoolId)`。
- 数据库不存在时会自动创建并执行建表语句，因此运行账号需要 `CREATEDB` 权限。

## 主库表（schema.main.ts）

| 表名 | 用途 |
| --- | --- |
| `schools` | 学校清单，`id` 是学校库名中的 `<schoolId>` |
| `admins` | 超管 / 学校 / 年级 / 班级管理员；`school_id` 为空表示超管 |
| `applications` | 入驻申请与审核状态，含被删学校 ID 快照 |
| `announcements` | 公告，支持类型（info / warning / important） |
| `system_settings` | 键值对系统设置（界面开关、邮件配置项等） |
| `mail_services` | 邮件服务，按 `priority` 故障转移 |
| `mail_templates` | 邮件模板，变量占位符由代码渲染 |
| `third_party_apis` | 历史遗留空表（保留兼容） |
| `api_tokens` | 开放 API 凭证，只存 `sha256(token)` 与前缀 |
| `api_audit_logs` | 开放 API 调用审计（含失败与限流） |
| `admin_impersonation_logs` | 超管进入 / 退出组织的审计 |

::: warning 敏感字段
`admins.password_hash` 是 bcrypt 哈希；`api_tokens.token_hash` 是 sha256。两者都不可逆向。
`system_settings` 中可能保存邮件密码，**禁止打印整表内容到日志或分享给他人**。
:::

## 学校库表（schema.school.ts）

| 表名 | 用途 |
| --- | --- |
| `grades` | 年级 |
| `classes` | 班级，外键指向年级 |
| `users` | 学生账号、积分汇总、邮箱、禁用与强制改密标志 |
| `score_logs` | 每次加减分记录（操作人、事由、变动值、时间） |
| `score_templates` | 预置加分 / 减分项 |
| `seat_layout_config` | 每个班级的分组数、每组行列、是否有过道 |
| `seat_data` | 座位格与学生绑定关系 |
| `api_idempotency` | 开放 API 的 `Idempotency-Key` 记录（24 小时） |

## 字段约定

| 约定 | 说明 |
| --- | --- |
| 主键 | `serial`（自增整数），迁移后由脚本 `setval` 校准序列 |
| 时间列 | **TEXT + ISO 8601 字符串**（`new Date().toISOString()`），不是 `timestamptz` |
| 布尔语义 | 用整数 `0 / 1`，如 `disabled`、`must_change_password`、`active` |
| 唯一约束 | 允许多个 NULL（如 `users.email`、`admins.school_id`），与旧 SQLite 行为一致 |
| JSON 数据 | 以 TEXT 存 JSON 字符串（如 `scopes`、`variables`） |

## DDL 与迁移

- **DDL 唯一来源**：`server/database/ddl.ts` 的 `MAIN_DDL` / `SCHOOL_DDL`。
- 服务启动时 `server/plugins/db-init.ts` 会：
  1. 调用 `initDatabase()` 建主表 + 种子数据；
  2. 调用 `migrateAllSchoolDbs()` 确保所有学校库建表完成。
- 种子数据包括：初始超管、6 个界面设置 key、8 个邮件设置 key、3 个邮件模板；都用 `ON CONFLICT DO NOTHING`，可重复执行。

## 备份与恢复

备份不再复制 `.db` 文件，而是通过 `/api/data/backup` 导出**逻辑 dump**（JSON）：

- 遍历 `information_schema.tables` 与 `information_schema.columns`；
- 记录每张表的列名与全部行；
- 恢复时 `TRUNCATE ... RESTART IDENTITY CASCADE`，按依赖顺序插入，并用 `setval` 重置序列；
- 对 schema 差异容错：源库多出的列会被忽略。

详见 [部署指南](./deploy.md#数据库备份与恢复) 与 [PostgreSQL 迁移](./postgres-migration.md)。
