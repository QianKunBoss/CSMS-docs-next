import { hopeTheme } from "vuepress-theme-hope";
import { enNavbar, zhNavbar } from "./navbar/index.js";
import { enSidebar, zhSidebar } from "./sidebar/index.js";

export default hopeTheme({
  hostname: "https://github.com/QianKunBoss/ClassScoreManageSystem",

  author: {
    name: "CSMS",
    url: "https://github.com/QianKunBoss/ClassScoreManageSystem",
  },

  logo: "/logo.png",

  repo: "QianKunBoss/ClassScoreManageSystem",

  docsDir: "src",

  // 导航栏
  // navbar,

  // // 侧边栏
  // sidebar,

  // // 页脚
  
  displayFooter: true,
  copyright: false,

  locales: {
    "/": {
      // navbar
      navbar: zhNavbar,

      // sidebar
      sidebar: zhSidebar,

      //  autocorrect-disable
      // 注意：备案号需替换为站点自有备案；无备案时请删除下方 beian 一行
      footer: "Copyright (c) 2026 CSMS | " +
          '本文档以 CC BY-NC-SA 4.0 许可协议授权。',
      //  autocorrect-enable

      displayFooter: true,

      metaLocales: {
        editLink: "编辑此页面",
      },
    },

    "/en-us/": {
      // navbar
      navbar: enNavbar,

      // sidebar
      sidebar: enSidebar,

      footer: "Copyright (c) 2026 CSMS | Licensed under CC BY-NC-SA 4.0.",

      displayFooter: true,

      metaLocales: {
        editLink: "编辑此页面",
      },
    },
  },

  // 多语言配置
  metaLocales: {
    editLink: "在 GitHub 上编辑此页",
  },
  pure: true,
  markdown: {
    align: true,
    attrs: true,
    component: true,
    demo: true,
    include: true,
    mark: true,
    plantuml: true,
    spoiler: true,
    stylize: [
      {
        matcher: "Recommended",
        replacer: ({ tag }) => {
          if (tag === "em")
            return {
              tag: "Badge",
              attrs: { type: "tip" },
              content: "Recommended",
            };
        },
      },
    ],
    sub: true,
    sup: true,
    tasklist: true,
    vPre: true,
    imgSize: true,
    obsidianImgSize: true,
    imgMark: true,

    // insert component easily

    // 在启用之前安装 echarts
    // echarts: true, // 文档无 echarts 代码块，关闭以省内存

    // 在启用之前安装 flowchart.ts
    // flowchart: true, // 文档无 flowchart 代码块，关闭以省内存

    // gfm requires mathjax-full to provide tex support
    // gfm: true, // 文档无数学公式/脚注，关闭以省内存（mathjax-full 不再加载）

    // 在启用之前安装 katex
    // katex: true,

    // 在启用之前安装 mathjax-full
    // mathjax: true,

    // 在启用之前安装 mermaid
    mermaid: true,
    alert: true,
    hint: true,
    tabs: true,
    codeTabs: true,
    highlighter: {
      type: "shiki",
      themes: {
        light: "one-light",
        dark: "one-dark-pro",
      },
      // 仅加载文档实际使用的语言，避免 shiki 全量 ~200 语言撑爆堆内存（OOM 主因之一）
      langs: [
        "json", "jsonc", "bash", "shell", "js", "javascript", "ts", "typescript",
        "powershell", "http", "yaml", "yml", "xml", "html", "css", "vue",
        "markdown", "md", "diff", "dockerfile", "ini", "sql", "java", "python"
      ],
      highlightLines: true,
      notationDiff: true,
      notationFocus: true,
      notationHighlight: true,
    },
  },
  // 在这里配置主题提供的插件
  plugins: {
    icon: {
      assets: "fontawesome-with-brands",
    },

    // // 注意：仅用于测试！你必须自行生成并在生产环境中使用自己的评论服务
    // comment: {
    //   provider: "Giscus",
    //   repo: "QianKunBoss/ClassScoreManageSystem",
    //   repoId: "R_kgDOMp3pZg",
    //   category: "Announcements",
    //   categoryId: "DIC_kwDOMp3pZs4CiBuf",
    //   mapping: "pathname",
    // },
    slimsearch: true,
    components: {
      components: ["Badge", "VPCard", "VPBanner"],
    },

    // 如果你需要 PWA。安装 @vuepress/plugin-pwa 并取消下方注释
    // pwa: {
    //   favicon: "/favicon.ico",
    //   cacheHTML: true,
    //   cacheImage: true,
    //   appendBase: true,
    //   apple: {
    //     icon: "/assets/icon/apple-icon-152.png",
    //     statusBarColor: "black",
    //   },
    //   msTile: {
    //     image: "/assets/icon/ms-icon-144.png",
    //     color: "#ffffff",
    //   },
    //   manifest: {
    //     icons: [
    //       {
    //         src: "/assets/icon/chrome-mask-512.png",
    //         sizes: "512x512",
    //         purpose: "maskable",
    //         type: "image/png",
    //       },
    //       {
    //         src: "/assets/icon/chrome-mask-192.png",
    //         sizes: "192x192",
    //         purpose: "maskable",
    //         type: "image/png",
    //       },
    //       {
    //         src: "/assets/icon/chrome-512.png",
    //         sizes: "512x512",
    //         type: "image/png",
    //       },
    //       {
    //         src: "/assets/icon/chrome-192.png",
    //         sizes: "192x192",
    //         type: "image/png",
    //       },
    //     ],
    //     shortcuts: [
    //       {
    //         name: "Demo",
    //         short_name: "Demo",
    //         url: "/demo/",
    //         icons: [
    //           {
    //             src: "/assets/icon/guide-maskable.png",
    //             sizes: "192x192",
    //             purpose: "maskable",
    //             type: "image/png",
    //           },
    //         ],
    //       },
    //     ],
    //   },
    // },
  },
});
