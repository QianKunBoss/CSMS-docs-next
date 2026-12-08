# ClassFire 文档站

这是 [ClassFire](https://github.com/QianKunBoss/ClassFire)（原 CSMS / ClassScoreManageSystem）的官方文档仓库。基于 [VuePress 2](https://vuejs.press/) + [vuepress-theme-hope](https://theme-hope.vuejs.press/) 搭建，支持简体中文与英文（zh-CN / en-US）双语。

线上地址由 Cloudflare Pages 托管（项目名 `csms-docs`），推送到 `main` 后自动构建并发布。

## 文档分为两条线

| 入口 | 面向 | 路径 |
| --- | --- | --- |
| **使用者指南** | 超管 / 学校管理员 / 班主任 / 学生 | `src/quick-start/` |
| **开发者指南** | 开发 / 运维 | `src/guide/` |
| **API 参考** | 第三方对接 | `src/reference/` |

新增页面时，请同步更新 `src/.vuepress/navbar/` 与 `src/.vuepress/sidebar/` 下的中英文导航配置。

## 本地预览

1. 安装 **Node.js 20+**（推荐 22+）与 **pnpm**（可用 `corepack enable`）。
2. 安装依赖：

   ```sh
   pnpm install
   ```

3. 启动开发服务器：

   ```sh
   pnpm run docs:dev
   ```

   默认打开 <http://localhost:8080/>。修改 Markdown 会自动热更新。

> ⚠️ 在部分受限环境下，若安装/启动被「safe-delete」类预载拦截，请在命令前加 `NODE_OPTIONS=`：
> ```sh
> NODE_OPTIONS= pnpm run docs:dev
> ```

## 构建静态产物

```sh
pnpm run docs:build
```

产物输出到 **`src/.vuepress/dist/`**（不是项目根的 `dist/`）。生成 PDF 用 `pnpm run export-pdf`。

## 生产部署

### 方式一：Cloudflare Pages（当前线上方式，自动）

仓库 `.github/workflows/deploy-docs.yml` 已配置好：

- 触发：推送到 `main` 分支（或手动 `workflow_dispatch`）
- 流程：`pnpm install --frozen-lockfile` → `pnpm run docs:build` → 上传 `src/.vuepress/dist`
- 目标：Cloudflare Pages 项目 `csms-docs`

**不需要手动部署**，`git push origin main` 即发布。依赖的 Secrets：`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`（已在仓库配置）。

### 方式二：GitHub Pages（自动）

仓库 `.github/workflows/deploy-github-pages.yml` 会在推送 `main` 时自动构建并发布到 GitHub Pages：

- 默认按**项目站点**路径构建：`https://qiankunboss.github.io/CSMS-docs-next/`
- 站点 `base` 由环境变量 `DOCS_BASE` 注入，本地默认 `/`
- 若绑定自定义域名（如 `docs.classfire.tianrld.top`），在仓库 **Settings → Secrets and variables → Actions → Variables** 新建 `DOCS_BASE = /`

> ⚠️ **首次启用**：需要到仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。Pages 未启用时 `actions/deploy-pages` 会失败。

### 方式三：本地或自有服务器静态托管

产物是纯静态文件，可放到任意静态托管（Nginx / Caddy / OSS / GitHub Pages）。

本地快速验证：

```sh
python -m http.server 8099 --directory src/.vuepress/dist
# 打开 http://127.0.0.1:8099/
```

Nginx 示例：

```nginx
server {
    listen 80;
    server_name docs.example.com;
    root /www/wwwroot/classfire-docs/src/.vuepress/dist;
    index index.html;
    location / { try_files $uri $uri/ =404; }
}
```

> VuePress 生成的是带 `.html` 的静态链接，无需 SPA fallback。若配了自定义域名，记得在 Cloudflare Pages 的自定义域名设置里同步。

## 目录结构

```text
src/
├── README.md              # 中文首页（双入口卡片）
├── .vuepress/
│   ├── config.ts           # 站点标题、语言
│   ├── navbar/             # 顶部导航（zh / en）
│   ├── sidebar/            # 侧边栏（zh / en）
│   ├── theme.ts / styles/  # 主题与样式
│   └── dist/               # 构建产物（构建后生成）
├── quick-start/            # 使用者指南
│   ├── README.md           总览
│   ├── apply*.md           入驻流程
│   ├── user-*.md           各角色操作
│   └── organization-view.md  组织视图与进入组织（含标注截图）
├── guide/                  # 开发者指南
│   ├── README.md           总览
│   ├── getting-started.md  本地快速开始
│   ├── architecture.md     架构总览
│   ├── roles.md / features.md
│   ├── data-model.md       数据模型（PostgreSQL）
│   ├── postgres-migration.md  SQLite → PG 迁移
│   ├── deploy.md           部署
│   └── faq.md              常见问题
├── reference/              # API 参考
├── image/screens/          # 文档用截图与标注图
└── en-us/                  # 英文版（结构对应）
```

## 编写约定

- 直接编辑 Markdown，避免用可视化编辑器改写格式。
- 使用了 vuepress-theme-hope 的扩展语法：`VPCard` 卡片、`::: tip / warning` 提示框、Mermaid 图、代码组等，详见 [主题文档](https://theme-hope.vuejs.press/)。
- 面向使用者的页面**不要出现代码/环境变量细节**；面向开发者的页面不要写成操作手册。
- 新增或调整页面后，同步中英文导航。
- 截图放 `src/image/screens/`，重要界面建议叠加中文标注（引导线 + 说明框），让用户一眼看懂。

## 贡献

欢迎通过 [Pull Request](https://github.com/QianKunBoss/CSMS-docs-next/pulls) 提交改进。提交前请运行 `pnpm run docs:build` 确保构建通过。

## 许可证

本文档内容以 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 授权；ClassFire 软件本身采用 [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)。
