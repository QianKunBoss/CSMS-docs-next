import { navbar } from "vuepress-theme-hope";

export const zhNavbar = navbar([
  {
    text: "首页",
    icon: "home",
    link: "/",
  },
  {
    text: "快速上手",
    icon: "rocket",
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
        text: "接入QQ机器人",
        link: "qq-bot",
      },
    ],
  },
  {
    text: "开发文档",
    icon: "book",
    children: [
      {
        text: "使用指南",
        prefix: "/guide/",
        children: [
          {
            text: "项目简介",
            link: "",
          },
          {
            text: "快速开始",
            link: "getting-started",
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
        text: "API 参考",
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
    link: "https://github.com/QianKunBoss/ClassScoreManageSystem",
  },
]);
