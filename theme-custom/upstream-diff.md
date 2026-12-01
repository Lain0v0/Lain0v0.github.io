# 与上游主题的差异清单

> 本文件由 `npm run theme:custom-report` 生成，**不要手改**。
> 主题来源：`theme/main`，合并基点：`e7615a7f`，生成时间：2026-12-01。

## 总览

| 口径 | 数量 |
|---|---|
| 全部改动文件 | 254 |
| 其中源码 | 57 |
| 其中内容/资源/测试 | 179 |
| 新增 | 180 |
| 修改 | 60 |
| 删除 | 13 |

功能与取舍说明见 [README.md](README.md) 的功能索引；本文件只回答「改了哪些文件」。

### 源码改动（57）

| 文件 | 状态 | 区域 |
|---|---|---|
| astro.config.mjs | M (+1/-1) | 数据与配置 |
| package.json | M (+3/-1) | 数据与配置 |
| site.config.mjs | M (+10/-20) | 数据与配置 |
| src/components/admin/admin-content-edit-dev-state.ts | M (+2/-1) | 布局与组件 |
| src/components/admin/admin-content-editor-registry.ts | M (+30/-4) | 布局与组件 |
| src/components/admin/AdminContentEditPage.astro | M (+3/-1) | 布局与组件 |
| src/components/admin/AdminPageSection.astro | M (+3/-1) | 布局与组件 |
| src/components/admin/editor/fixed-page/about-editor-island-props.ts | M (+2/-0) | 布局与组件 |
| src/components/admin/editor/fixed-page/AboutEditorWorkspace.svelte | M (+13/-9) | 布局与组件 |
| src/components/admin/editor/shared/content-editor-adapters.ts | M (+28/-1) | 布局与组件 |
| src/components/admin/editor/shared/content-editor-client.ts | M (+4/-0) | 布局与组件 |
| src/components/ArchivePageView.astro | M (+1/-1) | 布局与组件 |
| src/components/EntryListItem.astro | M (+8/-3) | 布局与组件 |
| src/components/EssayCard.astro | M (+8/-3) | 布局与组件 |
| src/components/EssayPageView.astro | M (+1/-1) | 布局与组件 |
| src/components/HeroImage.astro | M (+3/-1) | 布局与组件 |
| src/layouts/ArticleLayout.astro | M (+11/-5) | 布局与组件 |
| src/layouts/BaseLayout.astro | M (+120/-16) | 布局与组件 |
| src/lib/admin-console/content-collections.ts | M (+27/-2) | 后台与设置模型 |
| src/lib/admin-console/content-editor-payload.ts | M (+17/-4) | 后台与设置模型 |
| src/lib/admin-console/content-source-index.ts | M (+32/-3) | 后台与设置模型 |
| src/lib/admin-console/content-timeline-contract.ts | A (+79/-0) | 后台与设置模型 |
| src/lib/admin-console/content-write-plan.ts | M (+8/-0) | 后台与设置模型 |
| src/lib/admin-console/content.ts | M (+4/-0) | 后台与设置模型 |
| src/lib/admin-console/frontmatter.ts | M (+13/-6) | 后台与设置模型 |
| src/lib/admin-console/overview.ts | M (+1/-1) | 后台与设置模型 |
| src/lib/admin-console/theme-shared.ts | M (+12/-2) | 后台与设置模型 |
| src/lib/data-updated-date.ts | A (+40/-0) | 其他 |
| src/lib/theme-settings.ts | M (+50/-4) | 后台与设置模型 |
| src/pages/404.astro | A (+31/-0) | 页面 |
| src/pages/admin/theme/index.astro | M (+2/-0) | 页面 |
| src/pages/api/admin/content/entry.ts | M (+6/-0) | 页面 |
| src/pages/archive/[slug].astro	src/pages/posts/[slug].astro | R092 | 页面 |
| src/pages/archive/rss.xml.js | M (+1/-1) | 页面 |
| src/pages/dancelist/index.astro | A (+70/-0) | 页面 |
| src/pages/dancelist/pypy/index.astro | A (+81/-0) | 页面 |
| src/pages/dancelist/pypy/songs.json.ts | A (+13/-0) | 页面 |
| src/pages/essay/[slug].astro | M (+1/-1) | 页面 |
| src/pages/essay/rss.xml.js | M (+1/-1) | 页面 |
| src/pages/index.astro | M (+2/-2) | 页面 |
| src/pages/timeline/index.astro | A (+35/-0) | 页面 |
| src/plugins/sanitize-schema.mjs | M (+13/-0) | 其他 |
| src/scripts/admin-console/controls.ts | M (+8/-0) | 脚本 |
| src/scripts/admin-console/form-codec.ts | M (+20/-0) | 脚本 |
| src/scripts/admin-console/index.ts | M (+8/-0) | 脚本 |
| src/scripts/admin-console/validation.ts | M (+15/-3) | 脚本 |
| src/scripts/dancelist-numbers.ts | A (+49/-0) | 脚本 |
| src/scripts/dancelist-pypy.ts | A (+379/-0) | 脚本 |
| src/scripts/sidebar-floating-actions.ts | M (+6/-15) | 脚本 |
| src/scripts/site-runtime.ts | A (+20/-0) | 脚本 |
| src/styles/about.css | M (+24/-0) | 样式 |
| src/styles/components/code-block.css | M (+4/-0) | 样式 |
| src/styles/components/layout.css | M (+72/-3) | 样式 |
| src/styles/components/prose.css | M (+11/-0) | 样式 |
| src/styles/dancelist-pypy.css | A (+312/-0) | 样式 |
| src/styles/dancelist.css | A (+190/-0) | 样式 |
| src/utils/site-runtime.ts | A (+14/-0) | 其他 |

### 内容、资源与测试（179）

| 文件 | 状态 | 区域 |
|---|---|---|
| public/apple-touch-icon.png | M (+-/--) | 静态资源 |
| public/author/avatar.png | A (+-/--) | 静态资源 |
| public/author/avatar.webp | M (+-/--) | 静态资源 |
| public/CNAME | A (+1/-0) | 静态资源 |
| public/covers/avatar-fit.webp | A (+-/--) | 静态资源 |
| public/covers/dynamic-blog-setup.webp | A (+-/--) | 静态资源 |
| public/covers/test.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/53d0zFLDLDs.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/6245PyzdtLw.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/7UxB8Jpe3mY.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/8d67hV_lgnk.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/8jKtq528ZPg.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/C60xVevATQM.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/clgGG_qWFww.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/cTDWp6BwOwU.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/cxTd1WkmeeQ.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/Dpcx_wfuZpA.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/EZ-mJbkyG80.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/Ga2vMXmSNIQ.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/GFHgy3nrOOE.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/IpoR_xlslLI.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/ISw5V8jXVSE.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/J_klz7zDKno.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/jJSjUhN7nSc.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/kJoWhfXW0ak.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/KS8MsVklxMo.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/KvoMV6TFIZY.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/nzQoZMyy6EA.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/o2jKu58Ehb4.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/qZZtnke6qPo.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/wEEbtG5Uldg.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/WjpcAlbqfWI.webp | A (+-/--) | 静态资源 |
| public/dancelist_cover/X2U217j0wMY.webp | A (+-/--) | 静态资源 |
| public/favicon-32x32.png | M (+-/--) | 静态资源 |
| public/favicon.ico | A (+-/--) | 静态资源 |
| public/friends/chenglin.webp | A (+-/--) | 静态资源 |
| public/images/memo/anime-video.webp | A (+-/--) | 静态资源 |
| public/media/essay/avatar-fit/jiaozhun.gif | A (+-/--) | 静态资源 |
| public/music/八奈見杏菜(CV- 遠野ひかる) - LOVE 2000.jpg | A (+-/--) | 静态资源 |
| public/music/八奈見杏菜(CV- 遠野ひかる) - LOVE 2000.lrc | A (+96/-0) | 静态资源 |
| public/music/八奈見杏菜(CV- 遠野ひかる) - LOVE 2000.mp3 | A (+-/--) | 静态资源 |
| public/music/aiko - skirt.jpg | A (+-/--) | 静态资源 |
| public/music/aiko - skirt.lrc | A (+48/-0) | 静态资源 |
| public/music/aiko - skirt.mp3 | A (+-/--) | 静态资源 |
| public/music/LONGMAN - spiral.jpg | A (+-/--) | 静态资源 |
| public/music/LONGMAN - spiral.lrc | A (+109/-0) | 静态资源 |
| public/music/LONGMAN - spiral.mp3 | A (+-/--) | 静态资源 |
| public/music/milet - Anytime Anywhere.jpg | A (+-/--) | 静态资源 |
| public/music/milet - Anytime Anywhere.lrc | A (+107/-0) | 静态资源 |
| public/music/milet - Anytime Anywhere.mp3 | A (+-/--) | 静态资源 |
| public/og.jpg | A (+-/--) | 静态资源 |
| public/og.png | D (+-/--) | 静态资源 |
| src/content/about/index.md | M (+35/-20) | 内容 |
| src/content/bits/bits-2025-02-03-0101.md | M (+1/-1) | 内容 |
| src/content/bits/bits-2026-02-03-2230.md | M (+1/-0) | 内容 |
| src/content/essay/admin-console-guide.md | D (+0/-73) | 内容 |
| src/content/essay/anime-video/index.md | A (+787/-0) | 内容 |
| src/content/essay/anime-video/PixPin_2025-09-25_17-11-05.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-06_16-45-09.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-06_17-17-05.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-06_17-19-06.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-06_17-21-17.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-06_17-25-19.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-06_18-35-47.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-06_18-44-48.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-08_13-00-33.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/PixPin_2025-10-08_15-45-12.webp | A (+-/--) | 内容 |
| src/content/essay/anime-video/title.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/臂展模式.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/测量身体比例.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/测试腿部缩放比例.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/测试效果.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/穿衣.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/错误匹配.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/大腿骨骼下节点.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/导出模型.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/导入模型.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/垫脚脚尖部下陷.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/动捕与IK1.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/动捕与IK2.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/房间布局1.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/房间布局2.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/复制姿态.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/骨骼归零.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/骨骼没有归零.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/跪姿膝盖悬空.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/接收器1.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/接收器2.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/立杆.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/配置材质.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/启动器.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/取消手部的关系继承.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/全部锁定.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/全身校准.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/确定位置.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/热靴螺丝.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/身高模式.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/身体归零.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/视角球.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/视线高度与现实不一致.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/手臂伸不直.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/缩放骨骼.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/缩放回原样.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/锁定头部.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/锁定头部2.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/锁定腰部.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/腿部骨骼.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/腿部骨骼调整.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/腿无法伸直.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/吸附顶点.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/细化.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/显示骨骼.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/小腿继承缩放.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/新unity项目.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/修复骨骼.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/修改大腿.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/修改骨骼属性.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/修改网格设置.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/修改Avatar.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/隐藏的衣服显示.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/应用变换.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/应用缩放.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/应用腿部变换.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/游标吸附.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/与地面平齐.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/原点归零.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/原始Avatar.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/云台.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/站立姿势与现实不符.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/中文翻译.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/足部tracker.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/最低点.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/最终比例.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/坐标归零.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/avatar视点位置.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/index.md | A (+491/-0) | 内容 |
| src/content/essay/avatar-fit/SteamBlender测试版.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/title.webp | A (+-/--) | 内容 |
| src/content/essay/avatar-fit/Unity调整骨骼.webp | A (+-/--) | 内容 |
| src/content/essay/building-with-astro.md | D (+0/-164) | 内容 |
| src/content/essay/code-highlight-test.md | D (+0/-103) | 内容 |
| src/content/essay/content-console-guide.md | D (+0/-230) | 内容 |
| src/content/essay/docker-compose-use/index.md | A (+284/-0) | 内容 |
| src/content/essay/dynamic-blog-setup/index.md | A (+497/-0) | 内容 |
| src/content/essay/dynamic-blog-setup/tabbyssh.webp | A (+-/--) | 内容 |
| src/content/essay/dynamic-blog-setup/title.webp | A (+-/--) | 内容 |
| src/content/essay/markdown-guide.md | D (+0/-321) | 内容 |
| src/content/essay/public-ip/导入证书.webp | A (+-/--) | 内容 |
| src/content/essay/public-ip/反向代理.webp | A (+-/--) | 内容 |
| src/content/essay/public-ip/解析公网ip.webp | A (+-/--) | 内容 |
| src/content/essay/public-ip/配置范围.webp | A (+-/--) | 内容 |
| src/content/essay/public-ip/https提示.webp | A (+-/--) | 内容 |
| src/content/essay/public-ip/index.md | A (+162/-0) | 内容 |
| src/content/essay/public-ip/transmission登录.webp | A (+-/--) | 内容 |
| src/content/essay/public-ip/WanIP.webp | A (+-/--) | 内容 |
| src/content/essay/test/index.md | A (+239/-0) | 内容 |
| src/content/essay/test/test.webp | A (+-/--) | 内容 |
| src/content/essay/theme-console-guide.md | D (+0/-211) | 内容 |
| src/content/essay/theme-console/theme-console-article.webp | D (+-/--) | 内容 |
| src/content/essay/theme-console/theme-console-home.webp | D (+-/--) | 内容 |
| src/content/essay/theme-console/theme-console-page.webp | D (+-/--) | 内容 |
| src/content/essay/theme-console/theme-console-sidebar.webp | D (+-/--) | 内容 |
| src/content/essay/theme-console/theme-console-site.webp | D (+-/--) | 内容 |
| src/content/essay/theme-console/theme-console-typography.webp | D (+-/--) | 内容 |
| src/content/essay/wordpress-questions/缺少模组.webp | A (+-/--) | 内容 |
| src/content/essay/wordpress-questions/index.md | A (+245/-0) | 内容 |
| src/content/memo/index.md | M (+10/-61) | 内容 |
| src/content/timeline/index.md | A (+30/-0) | 内容 |
| src/data/dancelist.json | A (+3682/-0) | 数据与配置 |
| src/data/settings/home.json | M (+3/-3) | 数据与配置 |
| src/data/settings/page.json | M (+14/-6) | 数据与配置 |
| src/data/settings/shell.json | M (+28/-14) | 数据与配置 |
| src/data/settings/site.json | M (+22/-13) | 数据与配置 |
| src/data/songs.json | A (+1/-0) | 数据与配置 |
| tests/admin-content-capabilities.test.ts | M (+10/-6) | 测试与文档 |
| tests/admin-content-editor-registry.test.ts | M (+1/-0) | 测试与文档 |
| tests/admin-content-source-index.test.ts | M (+2/-1) | 测试与文档 |
| tests/admin-content.test.ts | M (+32/-6) | 测试与文档 |
| tests/admin-frontmatter.test.ts | M (+34/-0) | 测试与文档 |

## 按区域查看 diff

```powershell
git diff theme/main...HEAD -- src/pages
git diff theme/main...HEAD -- src/styles
```
