import { sidebar } from "vuepress-theme-hope";

export const zhSidebar = sidebar({
  "/": false,

  "/quick-start/": [
    {
      text: "使用者指南",
      icon: "user",
      collapsible: false,
      children: [
        {
          text: "概览",
          link: "",
        },
        {
          text: "申请入驻",
          icon: "school",
          collapsible: true,
          collapsed: false,
          link: "apply",
          children: [
            { text: "学校入驻", link: "apply-school" },
            { text: "年级入驻", link: "apply-grade" },
            { text: "班级入驻", link: "apply-class" },
            { text: "学生导入", link: "apply-student" },
          ],
        },
        {
          text: "用户操作",
          icon: "user",
          collapsible: true,
          collapsed: false,
          link: "user-ops",
          children: [
            { text: "系统管理员", link: "user-super-admin" },
            { text: "学校管理员", link: "user-school-admin" },
            { text: "年级管理员", link: "user-grade-admin" },
            { text: "班级管理员", link: "user-class-admin" },
          ],
        },
        {
          text: "组织视图与进入组织",
          link: "organization-view",
          icon: "project-diagram",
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
      text: "开发者指南",
      link: "",
    },
    "getting-started",
    "architecture",
    "roles",
    "features",
    "data-model",
    "postgres-migration",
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
