# 后台「主题 → 页面」标题/副标题

**目的**：页面的主标题、副标题在后台可改，写进 `src/data/settings/page.json`。默认只有 essay/archive/bits/memo/about，本站补了 **timeline（足迹）** 和 **dancelist（舞单）**。

## 文件

| 文件 | 锚点 | 改了什么 |
|---|---|---|
| `src/lib/theme-settings.ts` | `interface PageSettings` / `DEFAULT_PAGE` | 加 `timeline`、`dancelist` 两组 |
| `src/lib/theme-settings.ts` | `pageTimelineJson` / `pageDancelistJson` | 读取与回落 |
| `src/lib/admin-console/theme-shared.ts` | `canonicalizeAdminThemeSettings` | 规范化 + 克隆 + 校验表 |
| `src/components/admin/AdminPageSection.astro` | `pageTitleRows` | 加两行表格 |
| `src/scripts/admin-console/controls.ts` | `inputPageTimelineTitle` 等 | 控件引用 |
| `src/scripts/admin-console/form-codec.ts` | `page:` 收集块 | 读写表单 |
| `src/scripts/admin-console/validation.ts` | `PAGE_TITLE_INPUT_KEYS` | 校验聚焦目标 |
| `src/scripts/admin-console/index.ts` | `createFormCodec` 入参 | 传控件 |
| `src/data/settings/page.json` | — | 默认值 |

## 消费方

- `src/pages/timeline/index.astro`：`settings.page.timeline.title/subtitle`
- `src/pages/dancelist/index.astro`：`settings.page.dancelist.title/subtitle`

## 合并主题时

上游如果重做设置模型（比如改成 z.object schema），按新结构把 `timeline`/`dancelist` 两个键补上即可；后台表格和控件是跟着类型走的。
