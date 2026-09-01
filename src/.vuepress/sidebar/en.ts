import { sidebar } from "vuepress-theme-hope";

export const enSidebar = sidebar({
  "/en-us/": false,

  "/en-us/quick-start/": [
    {
      text: "Overview",
      link: "",
    },
    "apply",
    "user-ops",
    "qq-bot",
  ],

  "/en-us/guide/": [
    {
      text: "Introduction",
      link: "",
    },
    "getting-started",
    "roles",
    "features",
    "data-model",
    "deploy",
    "faq",
  ],

  "/en-us/reference/": [
    {
      text: "External Open API v1",
      link: "api-v1",
    },
    {
      text: "Internal API",
      link: "internal-api",
    },
  ],

  "/en-us/changelog": false,
});
