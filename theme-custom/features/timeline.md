# 足迹页 /timeline/ 与后台编辑

**目的**：把原来散装的 `src/content/timeline.md` 纳入内容集合，后台「内容管理 → 足迹」可以直接编辑正文；标题/副标题走主题设置。

## 新增文件

| 文件 | 作用 |
|---|---|
| `src/content/timeline/index.md` | 正文（原 `timeline.md` 搬进来） |
| `src/pages/timeline/index.astro` | 公开页，`getEntry('timeline','index')` + `render()` |
| `src/lib/admin-console/content-timeline-contract.ts` | 后台 payload / write-plan（与 about 同构，纯正文） |

## 改动的主题文件

| 文件 | 锚点 | 改了什么 |
|---|---|---|
| `src/content.config.ts` | `const timeline` | 新增集合，`schema: z.looseObject({})` |
| `src/lib/admin-console/content-collections.ts` | `ADMIN_CONTENT_COLLECTION_KEYS` | 加 `'timeline'` + capability（fixedPage、不可删除、不可新建） |
| `src/lib/admin-console/content-editor-payload.ts` | `collection === 'timeline'` | payload 分支 |
| `src/lib/admin-console/content-write-plan.ts` | `buildAdminTimelineWritePlan` | 写盘计划 |
| `src/lib/admin-console/content-source-index.ts` | `createTimelineSourceIndexItem` | 列表项 |
| `src/lib/admin-console/content.ts` | `getAdminContentPublicFallbackLabel` | 固定路由提示 |
| `src/pages/api/admin/content/entry.ts` | `rawCollection === 'timeline'` | 必须带 body |
| `src/components/admin/admin-content-editor-registry.ts` | `timeline:` 注册项 | 复用 about 岛的编辑器 |
| `src/components/admin/admin-content-edit-dev-state.ts` | `isAdminContentWorkspaceEditorPayload` | 允许 timeline |
| `src/components/admin/editor/shared/content-editor-adapters.ts` | `TIMELINE_ADAPTER` | 能力/adapter |
| `src/components/admin/editor/shared/content-editor-client.ts` | `collection: 'timeline'` | 保存请求体 |
| `src/components/admin/editor/fixed-page/AboutEditorWorkspace.svelte` | `collection` prop | about/timeline 共用，指令工具只在 about 开 |
| `src/components/admin/editor/fixed-page/about-editor-island-props.ts` | `collection?` | 同上的 props |
| `src/components/admin/AdminContentEditPage.astro` | `collection === 'timeline'` | 页面标题显示「足迹」 |

## 合并主题时

这是改动面最大的一块。上游若给 admin 加了新的集合能力：

1. 保留上游的架构，把 `timeline` 按同样形状加回去；
2. `ADMIN_CONTENT_COLLECTION_KEYS` / capability 表是类型驱动的，加回 key 后 TypeScript 会指出还需要补哪几处；
3. `AboutEditorWorkspace.svelte` 的 `collection` prop 是我们加的，合并时不要丢，否则 timeline 编辑器会退化成 about。

## 顺手修过的 bug

`src/lib/admin-console/frontmatter.ts`：起始标记只认单一换行，导致「开头 LF、正文 CRLF」的文件被判定为没有 frontmatter（详见 `admin-frontmatter.md`）。
