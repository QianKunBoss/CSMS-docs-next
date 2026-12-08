import { navbar } from "vuepress-theme-hope";

export const zhNavbar = navbar([
  {
    text: "首页",
    icon: "home",
    link: "/",
  },
  {
    text: "使用者指南",
    icon: "user",
    prefix: "/quick-start/",
    children: [
      {
        text: "概览",
        link: "",
      },
      {
        text: "申请入驻",
        link: "apply",
      },
      {
        text: "用户操作",
        link: "user-ops",
      },
      {
        text: "组织视图与进入组织",
        link: "organization-view",
      },
      {
        text: "接入QQ机器人",
        link: "qq-bot",
      },
    ],
  },
  {
    text: "开发者指南",
    icon: "code",
    prefix: "/guide/",
    children: [
      {
        text: "概览",
        link: "",
      },
      {
        text: "本地快速开始",
        link: "getting-started",
      },
      {
        text: "架构总览",
        link: "architecture",
      },
      {
        text: "权限体系",
        link: "roles",
      },
      {
        text: "功能详解",
        link: "features",
      },
      {
        text: "数据模型",
        link: "data-model",
      },
      {
        text: "PostgreSQL 迁移",
        link: "postgres-migration",
      },
      {
        text: "部署指南",
        link: "deploy",
      },
      {
        text: "常见问题",
        link: "faq",
      },
    ],
  },
  {
    text: "API 文档",
    icon: "plug",
    prefix: "/reference/",
    children: [
      {
        text: "外部开放 API v1",
        link: "api-v1",
      },
      {
        text: "内部接口",
        link: "internal-api",
      },
    ],
  },
  {
    text: "更新日志",
    icon: "history",
    link: "/changelog",
  },
  {
    text: "GitHub",
    icon: "github",
    link: "https://github.com/QianKunBoss/ClassFire",
  },
]);
