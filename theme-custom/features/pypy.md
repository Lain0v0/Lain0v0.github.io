# PyPy 舞库 /dancelist/pypy/

**目的**：4914 首 PyPyDance 曲库的搜索、分类、只看收藏、备注、上下页、收藏/备注导入导出。上游主题没有。

## 文件

| 类型 | 文件 |
|---|---|
| 新增 | `src/pages/dancelist/pypy/index.astro` |
| 新增 | `src/pages/dancelist/pypy/songs.json.ts`（静态 JSON 接口，带缓存头） |
| 新增 | `src/styles/dancelist-pypy.css` |
| 新增 | `src/scripts/dancelist-pypy.ts` |
| 新增 | `src/data/songs.json` |

## 锚点

- 页面根：`.pypy-page` + `data-pypy-app`，数据地址走 `data-songs-url`。
- 本地状态：localStorage `orinnge.pypy.loves` / `orinnge.pypy.remarks`。
- 旧站迁移：脚本里有 `loveMap` / `remarkMap` 的读取逻辑。

## 合并主题时

- 纯新增，冲突概率≈0。
- 只有 `layout.css` 的 wide 规则共用（见 `wide-pages.md`）。
