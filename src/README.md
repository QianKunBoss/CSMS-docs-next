---
home: true
icon: home
title: 首页
heroImage: /logo.png
heroText: ClassFire 文档
tagline: 班级操行分管理系统 · 官方文档
actions:
  - text: 我是使用者
    icon: user
    link: /quick-start/
    type: primary
  - text: 我是开发者
    icon: code
    link: /guide/
  - text: GitHub 仓库
    icon: github
    link: https://github.com/QianKunBoss/ClassFire

features:
  - title: 多校分级管理
    icon: school
    details: 超级管理员 / 学校管理员 / 年级管理员 / 班级管理员四级权限，学校数据物理隔离。
  - title: 实时积分管理
    icon: star
    details: 学生操行分实时记录与调整，支持积分模板、撤销与完整审计日志。
  - title: 可视化组织视图
    icon: project-diagram
    details: 组织结构图与用户星图双视图，展开/收起带平滑缓动，节点可直接右键管理。
  - title: 可视化座位表
    icon: chair
    details: 拖拽式座位布局编辑，一键生成与保存班级座位图。
  - title: 开放 API
    icon: code
    details: 对外提供 v1 开放 API（Bearer 鉴权 + 细粒度 scope），方便第三方系统对接。
  - title: PostgreSQL 存储
    icon: database
    details: v0.3.3 起迁移到 PostgreSQL，一租户一库，兼容层让业务代码零改动。

copyright: false
footer: |
  本文档以 CC BY-NC-SA 4.0 许可协议授权。
---

# 欢迎使用 ClassFire

**ClassFire**（原名 CSMS / ClassScoreManageSystem）是一套面向学校的班级操行分（综合素质评价）管理系统，基于 Nuxt 4 + Vue 3 + TypeScript + Drizzle ORM + PostgreSQL 构建，支持多校分级管理与实时积分追踪。

> 当前文档对应 **ClassFire v0.3.3**。

## 先选一个入口

<div class="vp-card-container">
  <VPCard
    title="我是使用者"
    desc="我是超管 / 学校管理员 / 班主任 / 学生。想知道怎么入驻、怎么登录、怎么加分、怎么进入组织——从这里开始。"
    link="/quick-start/"
  />
  <VPCard
    title="我是开发者"
    desc="我要本地开发、部署、改表、对接 API。想知道架构、数据库、环境变量、迁移脚本——从这里开始。"
    link="/guide/"
  />
  <VPCard
    title="API 参考"
    desc="外部开放 API v1 与内部接口清单，供第三方系统对接与二次开发使用。"
    link="/reference/api-v1.html"
  />
  <VPCard
    title="更新日志"
    desc="查看 ClassFire 各版本变更，v0.3.3 重点是从 SQLite 迁移到 PostgreSQL。"
    link="/changelog.html"
  />
</div>

## 一眼看懂系统

![组织结构视图](/image/screens/02-overview-org-annotated.png)

超管登录后可在「概览」页切换 **组织结构** 与 **用户星图** 两种视图；点击节点展开/收起，右键可直接管理。详见 [组织视图与进入组织](/quick-start/organization-view.html)。

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 全栈框架 | Nuxt 4 |
| 前端 | Vue 3 + TypeScript + Composition API |
| 数据库 | **PostgreSQL** + Drizzle ORM（一租户一库） |
| 样式 | Tailwind CSS 4 |
| 认证 | Session + BCrypt |
| 图表 | Chart.js |
| PWA | @vite-pwa/nuxt（Workbox） |
| 运行要求 | Node.js ≥ 20（推荐 22+）、PostgreSQL ≥ 13 |

> 当前版本：**v0.3.3** · [发布说明](https://github.com/QianKunBoss/ClassFire/releases/tag/v0.3.3) · [源码仓库](https://github.com/QianKunBoss/ClassFire)
