# 代码块限高与正文排版

**目的**：长代码块不再把页面撑开，超过 30em 内部滚动；正文行宽、iframe 比例按本站习惯微调。

## 文件

| 文件 | 锚点 | 改了什么 |
|---|---|---|
| `src/styles/components/code-block.css` | `.prose pre` | `max-height: 30em; overflow: auto` |
| `src/styles/components/prose.css` | `.prose iframe` | `aspect-ratio: 16/9`（B 站视频） |
| `src/styles/components/prose.css` | 行宽/字号 | 见文件顶部注释 |
| `src/styles/about.css` | `.page-hero img` | 关于/足迹顶部大图高度 260px（手机 150px） |

## 合并主题时

这些是「数值微调」，冲突时以上游结构为准，把数值改回本站值即可（在文件里搜 `30em`、`aspect-ratio`、`260px`）。
