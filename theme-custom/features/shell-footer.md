# 页脚 / 运行时长 / 回到顶部

**目的**：页脚压成一行「网站地图 · © 年份 作者 · Love U 运行时长」；运行时长按分钟刷新；回到顶部按钮桌面与移动端都出现。

## 文件

| 文件 | 锚点 | 改了什么 |
|---|---|---|
| `src/layouts/BaseLayout.astro` | `.site-footer__line` | 单行结构 |
| `src/layouts/BaseLayout.astro` | `siteRuntimeInitial` | 构建期先渲染时长，避免闪烁 |
| `src/styles/components/layout.css` | `.site-footer__line` | flex 居中、分隔符 |
| `src/scripts/site-runtime.ts` + `src/utils/site-runtime.ts` | `data-site-runtime` | 客户端每分钟刷新 |
| `src/scripts/sidebar-floating-actions.ts` | `threshold` | `Math.max(480, innerHeight)` 后显示回顶按钮 |
| `src/styles/components/layout.css` | `.float-action` / `.scroll-top` | 浮动按钮样式 |

## 合并主题时

- 页脚结构以上游为准时，把三段的顺序和分隔符照旧补回。
- `site-runtime` 是自己的脚本，新增文件，直接保留。
