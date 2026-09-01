import { sidebar } from "vuepress-theme-hope";

export const enSidebar = sidebar({
  "/en-us/": false,

  "/en-us/quick-start/": [
    {
      text: "Quick Start",
      icon: "rocket",
      collapsible: true,
      children: [
        {
          text: "Overview",
          link: "",
        },
        {
          text: "Apply for Access",
          icon: "school",
          collapsible: true,
          collapsed: true,
          link: "apply",
          children: [
            { text: "School Onboarding", link: "apply-school" },
            { text: "Grade Onboarding", link: "apply-grade" },
            { text: "Class Onboarding", link: "apply-class" },
            { text: "Student Import", link: "apply-student" },
          ],
        },
        {
          text: "User Operations",
          icon: "user",
          collapsible: true,
          collapsed: true,
          link: "user-ops",
          children: [
            { text: "System Admin", link: "user-super-admin" },
            { text: "School Admin", link: "user-school-admin" },
            { text: "Grade Admin", link: "user-grade-admin" },
            { text: "Class Admin", link: "user-class-admin" },
          ],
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
