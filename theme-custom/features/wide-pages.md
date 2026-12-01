# 全宽页（隐藏侧栏）

**目的**：舞单、PyPy 舞库这类浏览型页面铺满窗口，不显示侧栏；左上角保留「← 琳琳小屋」返回条。

## 文件

| 文件 | 锚点 | 改了什么 |
|---|---|---|
| `src/layouts/BaseLayout.astro` | prop `wide`、`wide-page` body class | 隐藏 Sidebar / divider |
| `src/layouts/BaseLayout.astro` | `.wide-bar` | 顶部返回条 |
| `src/styles/components/layout.css` | `body.wide-page .shell` / `.content` | 单列、无 max-width、内边距 |
| `src/styles/components/layout.css` | `@media (max-width: 640px) body.wide-page` | 窄屏内边距 |

## 使用

页面里给 `<BaseLayout wide>` 即可（`src/pages/dancelist/index.astro`、`src/pages/dancelist/pypy/index.astro`）。

## 合并主题时

上游如果重做壳层（比如换成 grid 布局或加 layer），优先用上游的壳层结构，再把 `wide` 的三条规则补回去：

1. `.shell` 单列；
2. 隐藏 `.sidebar` 和 `.divider`；
3. `.content__inner` 取消 `max-width`。
