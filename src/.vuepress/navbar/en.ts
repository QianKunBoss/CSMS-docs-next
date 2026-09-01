import { navbar } from "vuepress-theme-hope";

export const enNavbar = navbar([
  {
    text: "Guide",
    icon: "book",
    prefix: "/en-us/guide/",
    children: [
      {
        text: "Introduction",
        link: "",
      },
      {
        text: "Getting Started",
        link: "getting-started",
      },
      {
        text: "Roles & Permissions",
        link: "roles",
      },
      {
        text: "Features",
        link: "features",
      },
      {
        text: "Data Model",
        link: "data-model",
      },
      {
        text: "Deployment",
        link: "deploy",
      },
      {
        text: "FAQ",
        link: "faq",
      },
    ],
  },
  {
    text: "API Reference",
    icon: "code",
    prefix: "/en-us/reference/",
    children: [
      {
        text: "External Open API v1",
        link: "api-v1",
      },
      {
        text: "Internal API",
        link: "internal-api",
      },
    ],
  },
  {
    text: "Changelog",
    icon: "history",
    link: "/en-us/changelog",
  },
  {
    text: "GitHub",
    icon: "github",
    link: "https://github.com/QianKunBoss/ClassScoreManageSystem",
  },
]);
