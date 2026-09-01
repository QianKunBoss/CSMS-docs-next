import { navbar } from "vuepress-theme-hope";

export const enNavbar = navbar([
  {
    text: "Home",
    icon: "home",
    link: "/en-us/",
  },
  {
    text: "Quick Start",
    icon: "rocket",
    prefix: "/en-us/quick-start/",
    children: [
      {
        text: "Overview",
        link: "",
      },
      {
        text: "Apply for Onboarding",
        link: "apply",
      },
      {
        text: "User Operations",
        link: "user-ops",
      },
      {
        text: "QQ Bot Integration",
        link: "qq-bot",
      },
    ],
  },
  {
    text: "Developer Docs",
    icon: "book",
    children: [
      {
        text: "Guide",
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
