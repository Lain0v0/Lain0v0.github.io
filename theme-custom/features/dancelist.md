# 舞单页 /dancelist/

**目的**：全宽浏览收藏的 460 支舞，卡片固定尺寸、可切 PYPY/WANNA 编号、显示数据「更新于」日期。上游主题没有这个页面。

## 文件

| 类型 | 文件 |
|---|---|
| 新增 | `src/pages/dancelist/index.astro` |
| 新增 | `src/styles/dancelist.css` |
| 新增 | `src/scripts/dancelist-numbers.ts` |
| 新增 | `src/lib/data-updated-date.ts` |
| 新增 | `src/data/dancelist.json`、`public/dancelist_cover/` |
| 改动 | `src/styles/components/layout.css`（`body.wide-page` 全宽壳层） |
| 改动 | `src/lib/theme-settings.ts`（导航 id `dancelist`、`page.dancelist`） |
| 改动 | `src/data/settings/shell.json`（导航项） |

## 锚点

- 卡片网格：`dancelist.css` → `.dancelist-grid` 的 `grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr))`。
- 页头：`@media (min-width: 901px)` 里的 `.dancelist-page .page-header`（窄屏交给 layout.css 左对齐）。
- 编号切换：`dancelist-numbers.ts` 的 `MODE_KEY = 'orinnge.dancelist.mode'`。
- 更新日期：`index.astro` 的 `getDataUpdatedDate('src/data/dancelist.json')` → `data-updated-date.ts`。

## 合并主题时

- 上游没有 `/dancelist/`，新增文件直接保留。
- 上游如果改 `layout.css` 的壳层：优先用上游结构，再把 `body.wide-page`（隐藏侧栏/分隔线、`.content` 内边距）整段补回。
- 上游如果改 `theme-settings.ts` 的导航 union：把 `dancelist` 重新加进 `SidebarNavId`、`NAV_IDS`、`SIDEBAR_HREFS`。
