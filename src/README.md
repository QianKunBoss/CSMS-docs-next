---
home: true
icon: home
title: 首页
heroImage: /logo.png
heroText: CSMS 文档
tagline: 班级操行分管理系统 · 官方文档
actions:
  - text: 快速开始
    icon: rocket
    link: /guide/getting-started.html
    type: primary

  - text: GitHub 仓库
    icon: github
    link: https://github.com/QianKunBoss/ClassScoreManageSystem

features:
  - title: 多校分级管理
    icon: school
    details: 超级管理员 / 学校管理员 / 年级管理员 / 班级管理员四级权限，支持多校数据物理隔离。

  - title: 实时积分管理
    icon: star
    details: 学生操行分实时记录与调整，支持积分模板、撤销与完整审计日志。

  - title: 可视化座位表
    icon: chair
    details: 拖拽式座位布局编辑，一键生成与保存班级座位图。

  - title: 开放 API
    icon: code
    details: 对外提供 v1 开放 API（Bearer 鉴权 + 细粒度 scope），方便第三方系统对接。

  - title: PWA 渐进式应用
    icon: mobile
    details: 可安装到桌面与主屏幕，离线缓静态资源，数据请求始终走网络保证实时。

  - title: 邮件通知
    icon: envelope
    details: 入驻审核结果自动邮件通知，支持 SMTP / Resend 与在线模板编辑。

copyright: false
footer: |
  本文档以 CC BY-NC-SA 4.0 许可协议授权。
---

# 欢迎使用 CSMS

**CSMS（ClassScoreManageSystem）** 是一套面向学校的班级操行分（综合素质评价）管理系统，基于 Nuxt 4 + Vue 3 + TypeScript + Drizzle ORM + SQLite 构建，支持多校分级管理与实时积分追踪。

## 这份文档能帮你什么

<div class="vp-card-container">
  <VPCard
    title="使用指南"
    desc="从项目简介、快速开始，到权限体系、功能详解、数据模型、部署与常见问题，按模块分篇讲解。"
    link="/guide/"
  />
  <VPCard
    title="API 参考"
    desc="外部开放 API v1 与内部 Session 接口的完整端点、鉴权、错误码与示例。"
    link="/reference/api-v1.html"
  />
  <VPCard
    title="更新日志"
    desc="查看 CSMS 各版本的变更与新增能力。"
    link="/changelog.html"
  />
</div>

## 技术栈

- **前端 / 全栈框架**：Nuxt 4 + Vue 3 + TypeScript
- **数据库**：SQLite + Drizzle ORM（多租户：主库 + 每校独立分库）
- **样式**：Tailwind CSS 4
- **认证**：Session + BCrypt
- **可视化**：Chart.js
- **PWA**：@vite-pwa/nuxt（Workbox）
- **运行要求**：Node.js ≥ 18

> 当前文档对应 **CSMS v0.3.2**。如需完整的生产部署指南，请参阅 [部署指南](/guide/deploy.html)；如需对接第三方系统，请参阅 [外部开放 API v1](/reference/api-v1.html)。
