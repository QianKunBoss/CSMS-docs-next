import { sidebar } from "vuepress-theme-hope";

export const enSidebar = sidebar({
  "/en-us/": false,

  "/en-us/quick-start/": [
    {
      text: "Quick Start",
      collapsible: true,
      collapsed: true,
      children: [
        {
          text: "Overview",
          link: "",
          icon: "rocket",
        },
        {
          text: "Apply for Access",
          link: "apply",
          icon: "school",
        },
        {
          text: "User Operations",
          link: "user-ops",
          icon: "user",
        },
        {
          text: "QQ Bot Integration",
          link: "qq-bot",
          icon: "robot",
        },
      ],
    },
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
