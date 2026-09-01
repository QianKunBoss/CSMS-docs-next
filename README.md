# CSMS 文档

这是 [CSMS（ClassScoreManageSystem）](https://github.com/QianKunBoss/ClassScoreManageSystem) 的官方文档仓库。本文档基于 [VuePress 2](https://vuejs.press/) + [vuepress-theme-hope](https://theme-hope.vuejs.press/) 搭建，支持简体中文与英文（zh-CN / en-US）双语。

## 本地预览

1. 安装 **Node.js 20+** 环境（推荐 22+）。
2. 克隆并进入文档仓库。
3. 安装依赖（使用 pnpm，可借助 corepack 启用）：

   ```sh
   pnpm install
   ```

4. 启动文档开发服务器：

   ```sh
   pnpm run docs:dev
   ```

   > ⚠️ 在部分受限环境下，若安装/启动被「safe-delete」类预载拦截，请在命令前加 `NODE_OPTIONS=` 前缀，例如：
   > ```sh
   > NODE_OPTIONS= pnpm run docs:dev
   > ```

启动后在浏览器打开终端输出的地址（默认 [http://localhost:8080/](http://localhost:8080/)）即可浏览。修改任意 Markdown 文件，浏览器会自动热更新。

## 目录结构

```
src/
├── README.md            # 中文首页
├── guide/               # 使用指南（简介 / 快速开始 / 权限 / 功能 / 数据模型 / 部署 / FAQ）
├── reference/           # API 参考（外部开放 API v1 / 内部接口）
├── changelog.md         # 更新日志
└── en-us/               # 英文版（结构同上）
```

## 构建静态站点

```sh
pnpm run docs:build
```

构建产物输出到 `dist/`。如需生成 PDF，可运行 `pnpm run export-pdf`。

## 编写约定

- 文档内容尽量直接编辑 Markdown 文件，避免使用可视化 Markdown 编辑器。建议使用 [Visual Studio Code](https://code.visualstudio.com/) 编辑。
- 本文档使用了 vuepress-theme-hope 的扩展语法（卡片 `VPCard`、提示框、代码组等），详见 [主题文档](https://theme-hope.vuejs.press/)。
- 新增/调整页面后，请同步更新 `src/.vuepress/navbar/` 与 `src/.vuepress/sidebar/` 下的中英文导航配置。

## 贡献

欢迎通过 [Pull Request](https://github.com/QianKunBoss/ClassScoreManageSystem/pulls) 向本仓库提交改进。提交前请先阅读相关模块内容并确保本地 `pnpm run docs:build` 通过。

## 许可证

本文档内容以 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 许可协议授权。CSMS 软件本身采用 [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) 开源协议。
