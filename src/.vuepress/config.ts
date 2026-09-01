import { defineUserConfig, Plugin } from "vuepress";
import theme from "./theme.js";

export default defineUserConfig({
  base: "/",

  locales: {
    "/": {
      lang: "zh-CN",
      title: "CSMS 文档",
      description: "CSMS 班级操行分管理系统官方文档",
    },
    "/en-us/": {
      lang: "en-US",
      title: "CSMS Documentation",
      description: "Official documentation of CSMS Class Score Management System",
    },
  },
  theme
  // 和 PWA 一起启用
  // shouldPrefetch: false,
});
