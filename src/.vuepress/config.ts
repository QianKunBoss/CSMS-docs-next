import { defineUserConfig, Plugin } from "vuepress";
import theme from "./theme.js";

export default defineUserConfig({
  // Cloudflare Pages（自定义域名）用 "/"；GitHub Pages 项目站点用 "/<repo>/"
  // 由部署工作流通过 DOCS_BASE 环境变量注入，本地默认 "/"
  base: process.env.DOCS_BASE || "/",

  locales: {
    "/": {
      lang: "zh-CN",
      title: "ClassFire 文档",
      description: "ClassFire 班级操行分管理系统官方文档",
    },
    "/en-us/": {
      lang: "en-US",
      title: "ClassFire Documentation",
      description: "Official documentation of ClassFire Class Score Management System",
    },
  },
  theme
  // 和 PWA 一起启用
  // shouldPrefetch: false,
});
