import { navbar } from "vuepress-theme-hope";

export const zhNavbar = navbar([
  {
    text: "使用指南",
    icon: "book",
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
    icon: "code",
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
    link: "https://github.com/QianKunBoss/ClassScoreManageSystem",
  },
]);
