# 音乐播放器

**目的**：沿用原 Hugo 站的 APlayer（CDN 1.10.1），fixed + mini、随机循环、默认音量 0.15，挂在全站底部，后台页不渲染。

## 文件

- `src/layouts/BaseLayout.astro`：
  - `const musicTracks = [...]`（4 首，路径 `/music/*.mp3`、`*.jpg`、`*.lrc`）
  - 底部 APlayer 初始化脚本（`isAdminPage` 时跳过）
  - head 里的 APlayer CSS（`cdn.jsdelivr.net/npm/aplayer@1.10.1`）
- `public/music/`：音频 + 封面 + 歌词，同名三件套。

## 加一首歌

1. 三个文件放进 `public/music/`；
2. 在 `musicTracks` 加一条 `{ name, artist, url, cover, lrc }`；
3. `npm run build`（约 40MB 会原样进 `dist/`）。

## 合并主题时

- 上游如果重写 BaseLayout 底部脚本区：保留上游结构，把 `musicTracks` 数组和 APlayer 初始化整段贴回去。
- 上游如果改了 `<head>` 的样式加载顺序：APlayer CSS 放在 `<slot name="head" />` 之前即可。
- 注意 CSP：只有 Netlify/Cloudflare 的 `public/_headers` 会生效，GitHub Pages 忽略。
