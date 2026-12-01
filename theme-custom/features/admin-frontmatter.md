# 后台 frontmatter 换行兼容（bug 修复）

**问题**：Windows 上编辑过的 md 可能是「开头 LF、正文 CRLF」，后台的切分逻辑只认一种换行，于是整块 frontmatter 被当成正文——文章信息面板空白、正文里还能看到 `---`。

**修法**：`src/lib/admin-console/frontmatter.ts`

- `OPENING_MARKER = /^---(?:\r\n|\n)/`：起始标记两种换行都认；
- `detectLineEnding`：按起始行决定改写时用哪种换行，不再被正文的混用带偏。

配套测试：`tests/admin-frontmatter.test.ts`（含「混用换行」「CRLF 头 + LF 正文」用例）。

## 合并主题时

- 如果上游重写了 `splitMarkdownFrontmatter`：把 `OPENING_MARKER` 的两种换行判断和 `detectLineEnding` 的起始行优先逻辑补回去，测试也一起带过去。
- 如果上游已经修了同样的问题：删掉本地补丁，跑一遍测试确认。

## 数据侧

仓库里 3 篇文章（`public-ip`、`wordpress-questions`、`dynamic-blog-setup`）曾出现混用换行，已统一成 LF；`.gitattributes` 是 `* text=auto eol=lf`，新文件不会再出现。
