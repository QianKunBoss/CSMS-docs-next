import { sidebar } from "vuepress-theme-hope";

export const zhSidebar = sidebar({
  "/": false,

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
