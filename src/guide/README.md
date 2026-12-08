---
title: 开发者指南
icon: code
---

# 开发者指南

> 本栏目面向**开发者与运维人员**：本地开发、架构理解、数据库结构、部署升级、API 对接。
> 如果你只是想使用系统，请前往 [使用者指南](/quick-start/)。

ClassFire 是一个 Nuxt 4 全栈应用：前端、API、数据库访问都在同一个仓库里，没有独立后端服务。v0.3.3 起数据库从 SQLite 迁移到 **PostgreSQL**，但仍保持「一租户一库」的结构。

## 从这里开始

<div class="vp-card-container">
  <VPCard
    title="本地快速开始"
    desc="装依赖、配环境变量、连 PostgreSQL、跑起 dev server。"
    link="./getting-started.md"
  />
  <VPCard
    title="架构总览"
    desc="请求怎么走、模块怎么分、多租户怎么隔离、兼容层解决什么问题。"
    link="./architecture.md"
  />
  <VPCard
    title="数据模型"
    desc="主库与学校库的表、字段约定、DDL 唯一来源。"
    link="./data-model.md"
  />
  <VPCard
    title="PostgreSQL 迁移"
    desc="从 v0.3.2 的 SQLite 数据迁移到 PG，脚本用法与注意事项。"
    link="./postgres-migration.md"
  />
  <VPCard
    title="部署指南"
    desc="生产构建、环境变量、备份恢复、Docker / PM2 / 宝塔。"
    link="./deploy.md"
  />
  <VPCard
    title="API 参考"
    desc="外部开放 API v1 与内部接口清单。"
    link="/reference/api-v1.html"
  />
</div>

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 全栈框架 | Nuxt 4（Nitro 服务端） |
| 前端 | Vue 3 + TypeScript + Composition API |
| UI | Tailwind CSS 4 + lucide 图标 |
| 数据库 | PostgreSQL（主库 + 每校一个库） |
| ORM | Drizzle ORM（pg-core） |
| 原生 SQL 兼容层 | 自研（`?`→`$n`、`LIKE`→`ILIKE`、`get/all`） |
| 认证 | `nuxt-auth-utils` Session + bcryptjs |
| 图表 | Chart.js |
| PWA | @vite-pwa/nuxt（Workbox） |
| 运行要求 | Node.js ≥ 20（推荐 22+）、PostgreSQL ≥ 13 |

## 仓库结构速览

```text
app/
├─ pages/                 页面（superadmin/、admin/、student/…）
├─ components/            共享组件（OrgChart.vue、UserStarMap.vue…）
├─ middleware/            路由守卫（auth.global / super-admin / student）
└─ types/                 共享类型（OrgNode、StarNode…）

server/
├─ api/                   所有 API 路由
├─ database/
│  ├─ db.ts               连接池 + drizzle 实例 + 原生 SQL 兼容层
│  ├─ ddl.ts              主库 / 学校库 DDL 唯一来源
│  ├─ schema.main.ts      主库表定义（pg-core）
│  ├─ schema.school.ts    学校库表定义（pg-core）
│  └─ init.ts             启动期建表 + 种子数据
├─ utils/                 鉴权、备份、邮件、组织选人等工具
└─ plugins/db-init.ts     启动时初始化主库与各学校库

scripts/
├─ migrate-sqlite-to-pg.mjs   v0.3.2 → v0.3.3 数据迁移
└─ …                          其他一次性脚本
```

## 版本说明

- **当前版本**：v0.3.3（[发布说明](https://github.com/QianKunBoss/ClassFire/releases/tag/v0.3.3)）
- v0.3.3：数据库迁移到 PostgreSQL；组织视图双模式与位置缓动；进入组织（严格层级）与审计
- v0.3.2：外部开放 API v1、权限与统计筛选增强
- v0.3.1：邮箱登录 / 找回、用户管理模块
- v0.3.0：从 PHP + jQuery 完全重构为 Nuxt 4

> 源码：[github.com/QianKunBoss/ClassFire](https://github.com/QianKunBoss/ClassFire)
