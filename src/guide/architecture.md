---
title: 架构总览
icon: sitemap
---

# 架构总览

这篇文档回答三个问题：**代码怎么分层**、**一次请求怎么走**、**多租户怎么隔离**。

## 整体架构

```mermaid
flowchart TB
    U[浏览器 / PWA] -->|HTTPS| N[Nuxt 4 · Nitro 服务端]
    N --> M[路由中间件 auth.global / super-admin / student]
    M --> P[app/pages 页面组件]
    M --> A[server/api 接口]
    P --> A
    A --> D[server/database/db.ts]
    D -->|主库| PG0[(classfire)]
    D -->|学校库| PG1[(classfire_school_1)]
    D -->|学校库| PG2[(classfire_school_2)]
    D -->|学校库| PGN[(classfire_school_N)]
```

- **没有独立后端**：Nuxt 的 Nitro 同时承担 SSR、静态资源与 API。
- **页面数据基本都在客户端拉取**（`useFetch(..., { server: false })` 或 `onMounted`），服务端只渲染骨架；因此路由守卫也统一在客户端做鉴权，SSR 阶段不做重定向。

## 一次请求的生命周期

以「班主任给学生加分」为例：

```mermaid
sequenceDiagram
    participant B as 浏览器
    participant R as server/api/scores/post
    participant G as utils/auth
    participant D as db.ts
    participant P as PostgreSQL 学校库

    B->>R: POST /api/scores（携带 session cookie）
    R->>G: requireAdmin(event)
    G->>D: 主库查询 admins + session
    D-->>G: 管理员身份与 role
    G->>G: resolveSchoolScope() 判断可管班级
    R->>D: useSchoolDb(event, schoolId)
    D-->>R: drizzle 实例（该学校库连接池）
    R->>P: INSERT score_logs + UPDATE users.total_score（事务）
    P-->>R: 结果
    R-->>B: JSON
```

关键点：

1. **鉴权前置**：所有写操作先 `requireAdmin()`，再由 `resolveSchoolScope()` / `assertClassManagement()` 收敛到具体班级；不能只相信前端传的 `classId`。
2. **跨校参数校验**：超管传 `?schoolId=` 时，先确认主库里真有这所学校，避免凭空建出「幽灵库」。
3. **事务**：加分与积分汇总在同一事务里完成。

## 多租户：一租户一库

v0.3.3 延续了物理隔离设计，只是把「一个 `.db` 文件」换成「一个 PostgreSQL 数据库」：

| 层级 | 数据库 | 内容 |
| --- | --- | --- |
| 平台 | `classfire` | 学校、管理员、入驻申请、公告、API 凭证、系统设置 |
| 学校 A | `classfire_school_1` | 年级、班级、学生、积分记录、座位、幂等键 |
| 学校 B | `classfire_school_2` | 同上，但与 A 完全隔离 |

应用层入口：

```ts
useMainDb()                       // 主库 drizzle 实例
getMainRawClient()                // 主库原生 SQL 客户端
await useSchoolDb(event, id)      // 指定学校库 drizzle
await getSchoolRawClient(event, id)
```

连接池按**数据库名**缓存（`server/database/db.ts`），同一学校在同一进程里复用同一个池。新增学校时自动 `CREATE DATABASE`，删除学校时 `DROP DATABASE ... WITH (FORCE)`。

::: warning 建库权限
运行账户需要 `CREATEDB` 权限，否则新增学校会失败。
:::

## PostgreSQL 兼容层（为什么业务代码几乎没改）

迁移到 PG 时，历史代码里有 **138 处原生 SQL** 和 **215 处 `.get() / .all()`** 调用，都是 SQLite/MySQL 方言。兼容层在 `db.ts` 里统一处理：

| 问题 | 兼容层做法 |
| --- | --- |
| `client.execute({ sql, args })` 与 `client.execute(sql, args)` | 两种形态都接受 |
| `?` 占位符 | 扫描 SQL，跳过字符串/注释后转成 `$1, $2, …` |
| SQLite `LIKE` 大小写不敏感 | 自动转 `ILIKE`，保持搜索语义 |
| `db.select(...).get()` / `.all()` | 在四类构建器原型上补等价方法 |
| `count(*)` 返回 bigint 字符串 | 全局类型解析器转 `number` |

另外几处必须手改的 PG 差异：

- `GROUP BY` 严格校验：JOIN 出来的 `c.name` / `g.name` 必须写进 `GROUP BY`；
- `date()` / `datetime()` → `substr(created_at, 1, 10)` 或 ISO 字符串直接比较；
- `INSERT OR IGNORE` → `INSERT ... ON CONFLICT DO NOTHING`；
- `BEGIN/COMMIT` → 通过 `client.transaction()` 使用专用连接。

详见 [PostgreSQL 迁移](./postgres-migration.md)。

## 组织视图的渲染机制

两个视图都用「**计算布局 + 逐帧插值**」，不使用 CSS 流式布局：

1. 由树数据算出目标坐标（`computeLayout`）；
2. 节点增删时从旧坐标插值到新坐标；
3. 缓动函数 `easeInOutCubic`（先加速后减速），时长约 500ms；
4. 连线在每一帧按节点当前坐标重算，所以不会出现「节点动了线没动」；
5. 展开/收起前后记录根节点屏幕位置并补偿画布平移，根节点始终固定在原处。

| 视图 | 布局 | 连线 |
| --- | --- | --- |
| 组织结构图 | 自上而下 tidy tree，节点固定尺寸 | SVG 路径；单子节点为直线 |
| 用户星图 | 径向扇区，按叶子数分配角度 | SVG 直线，随节点同步插值 |

## 约定与红线

- **时间列统一用 TEXT 存 ISO 8601 字符串**，不要用 `timestamptz`——前端格式化与字符串比较都依赖这个约定。
- **DDL 唯一来源**是 `server/database/ddl.ts`；建库、初始化、迁移脚本都引用它，不要在别处手写 `CREATE TABLE`。
- **不要硬编码任何口令**：数据库密码、会话密钥都从环境变量读，`.env` 已在 `.gitignore` 中。
- **新增原生 SQL 时用 `?` 占位符即可**，兼容层会转换；但如果 SQL 里本来就有 `$n`，也能正常工作。
- **受保护页面不要在 SSR 阶段做鉴权重定向**（内部请求拿不到入站 Cookie），交给客户端中间件。
