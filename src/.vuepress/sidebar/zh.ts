import { sidebar } from "vuepress-theme-hope";

export const zhSidebar = sidebar({
  "/": false,

  "/quick-start/": [
    {
      text: "快速上手",
      collapsible: true,
      collapsed: true,
      children: [
        {
          text: "概览",
          link: "",
          icon: "rocket",
        },
        {
          text: "申请入驻",
          link: "apply",
          icon: "school",
        },
        {
          text: "用户操作",
          link: "user-ops",
          icon: "user",
        },
        {
          text: "接入QQ机器人",
          link: "qq-bot",
          icon: "robot",
        },
      ],
    },
  ],

  "/guide/": [
    {
      text: "项目简介",
      link: "",
    },
    "getting-started",
    "roles",
    "features",
    "data-model",
    "deploy",
    "faq",
  ],

  "/reference/": [
    {
      text: "外部开放 API v1",
      link: "api-v1",
    },
    {
      text: "内部接口",
      link: "internal-api",
    },
  ],

  "/changelog": false,
});
