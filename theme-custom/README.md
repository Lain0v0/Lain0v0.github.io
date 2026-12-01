# 主题自定义改动索引

这个目录记录**本站相对上游主题（cxro/astro-whono）做过的所有改动**，以及合并主题更新时的取舍规则。

- 先说清楚：**这里不存代码副本**。代码在 git 里，复制一份只会变成两份真相。
- 这里存的是「为什么改、改在哪个锚点、上游也改了怎么办」——这些是 git 生成不了的。
- 自动清单 `upstream-diff.md` 由 `npm run theme:custom-report` 生成，不要手改。

## 怎么用

每次同步主题：

```powershell
git fetch theme                 # 远程主题仓库（改名前叫 upstream）
npm run theme:sync-report       # 看「双方都改过」的文件
npm run theme:custom-report     # 刷新 upstream-diff.md
# 对照下面的功能表逐条取舍，再 merge
git merge theme/main
```

## 防误推设置（重要）

主题仓库曾经叫 `upstream`，而本地 `main` 跟踪的是 `upstream/main`——那时候一句 `git push` 就会推到主题作者仓库。正确配置：

```powershell
git remote rename upstream theme
git remote set-url --push theme DISABLED     # 禁止误推
git branch --unset-upstream                  # 解除 main 对主题的跟踪
git remote add origin git@github.com:Lain0v0/Lain0v0.github.io.git
git config remote.pushDefault origin
```

说明：

- `git branch --unset-upstream` 只解除**本地分支的默认推拉目标**，不会删除 `upstream/main` 这个 remote-tracking ref，所以 `git diff upstream/main` 仍然能用。
- 真正会让 `upstream/main` 改名字的是 `git remote rename`（改名后变成 `theme/main`）。
- 因此本目录的脚本**不写死** `upstream/main`，而是按 `theme/main` → `upstream/main` 顺序自动探测，也可以手动指定：
  `npm run theme:custom-report -- theme/main`

## 功能索引

| 功能 | 文档 | 主要文件 |
|---|---|---|
| 舞单页 `/dancelist/` | [features/dancelist.md](features/dancelist.md) | `src/pages/dancelist/index.astro`、`src/styles/dancelist.css` |
| PyPy 舞库 `/dancelist/pypy/` | [features/pypy.md](features/pypy.md) | `src/pages/dancelist/pypy/*`、`src/scripts/dancelist-pypy.ts` |
| 足迹页 `/timeline/` | [features/timeline.md](features/timeline.md) | `src/content/timeline/index.md`、`src/pages/timeline/index.astro` |
| 后台页面设置（含足迹/舞单标题） | [features/page-settings.md](features/page-settings.md) | `src/lib/theme-settings.ts`、`src/components/admin/AdminPageSection.astro` |
| 音乐播放器 | [features/music-player.md](features/music-player.md) | `src/layouts/BaseLayout.astro` 的 `musicTracks` |
| 页脚 / 运行时长 / 回到顶部 | [features/shell-footer.md](features/shell-footer.md) | `BaseLayout.astro`、`src/scripts/site-runtime.ts`、`layout.css` |
| 全宽页（隐藏侧栏） | [features/wide-pages.md](features/wide-pages.md) | `BaseLayout.astro` 的 `wide`、`layout.css` 的 `body.wide-page` |
| 代码块限高 / 正文排版 | [features/prose-code.md](features/prose-code.md) | `styles/components/code-block.css`、`prose.css` |
| 后台 frontmatter 换行兼容 | [features/admin-frontmatter.md](features/admin-frontmatter.md) | `src/lib/admin-console/frontmatter.ts` |
| 404 页面 | [features/404.md](features/404.md) | `src/pages/404.astro` |

## 当前差异规模

见 [upstream-diff.md](upstream-diff.md)（每次同步前重新生成）。粗分：内容与设置 ≈ 一半，源码 ≈ 57 个文件，其中真正独立的功能就是上表 10 项。
