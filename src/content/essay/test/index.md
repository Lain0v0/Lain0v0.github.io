---
{
  title: 这是一个测试文章,
  date: 2024-11-08,
  publishedAt: 2024-11-08T15:30:32+08:00,
  updatedAt: 2024-11-08,
  tags: [ Test ],
  slug: test,
  cover: public/covers/test.webp,
  description: 主要是为了测试stack主题的文章以及各种部件的使用效果
}
---



# Markdown 效果大测试

普通文字有什么效果呢？

## 视频组件
<div class="video-wrapper">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1SV4y1q7TL&page=1&high_quality=1&as_wide=1&autoplay=0" title="Bilibili 视频" scrolling="no" frameborder="0" allowfullscreen="true"></iframe>
</div>

## 1. 标题（Headings）

# H1 一级标题
## H2 二级标题
### H3 三级标题
#### H4 四级标题
##### H5 五级标题
###### H6 六级标题

## 2. 文本格式（Text Formatting）

普通文本。

**粗体**　*斜体*　***粗斜体***　~~删除线~~　`行内代码`

上标示例：x<sup>2</sup> + y<sup>2</sup> = z<sup>2</sup>  
下标示例：H<sub>2</sub>O  
高亮：<mark>这是高亮文字</mark>  
键盘按键：按 <kbd>Ctrl</kbd> + <kbd>C</kbd> 复制

转义字符：\*不是斜体\*　\_不是下划线\_　\#不是标题

## 3. 列表（Lists）

### 无序列表
- 项目一
- 项目二
  - 嵌套项目 2.1
  - 嵌套项目 2.2
    - 更深嵌套
- 项目三

### 有序列表
1. 第一步
2. 第二步
   1. 子步骤 2.1
   2. 子步骤 2.2
3. 第三步

### 任务列表（Task List）
- [x] 已完成的任务
- [ ] 未完成的任务
- [x] 另一个已完成项
  - [ ] 嵌套未完成
  - [x] 嵌套已完成

## 4. 链接与图片（Links & Images）

### 链接
- 行内链接：[GitHub](https://github.com)
- 带标题的链接：[Markdown 指南](https://www.markdownguide.org/ "官方指南")
- 自动链接：https://example.com
- 参考式链接：[参考链接][ref1]

[ref1]: https://example.com "参考链接标题"

### 图片
![示例图片](https://picsum.photos/800/400 "随机示例图")

![小图](https://picsum.photos/200/100)

## 5. 引用（Blockquotes）

> 这是一段普通引用。
>
> 可以包含**粗体**和`代码`。

> 嵌套引用：
>> 这是第二层
>>> 这是第三层

## 6. 代码（Code）

行内代码：`print("Hello")`

### 代码块（带语法高亮）

```python
def hello(name: str) -> str:
    """返回问候语"""
    return f"Hello, {name}!"

print(hello("Markdown"))
```

```javascript
const greet = (name) => {
  console.log(`Hello, ${name}!`);
};
greet("World");
```

```bash
echo "Hello from shell"
ls -la
```

```json
{
  "name": "markdown-test",
  "version": "1.0.0",
  "features": ["tables", "math", "html"]
}
```

## 7. 表格（Tables）

### 基础表格
| 左对齐 | 居中 | 右对齐 |
| :--- | :---: | ---: |
| 苹果 | 香蕉 | 橙子 |
| 100 | 200 | 300 |
| 长一点的文本 | 中 | 短 |

### 带格式的表格
| 功能 | 支持情况 | 备注 |
| --- | --- | --- |
| 粗体 | **支持** | 正常 |
| 代码 | `支持` | 正常 |
| 链接 | [支持](https://example.com) | 正常 |
| 删除线 | ~~支持~~ | 正常 |

## 8. 数学公式（Math / KaTeX）

行内公式：$E = mc^2$，$\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$

块级公式：

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

$$
\begin{aligned}
\nabla \times \vec{\mathbf{B}} -\, \frac{1}{c} \frac{\partial\vec{\mathbf{E}}}{\partial t} &= \frac{4\pi}{c}\vec{\mathbf{j}} \\
\nabla \cdot \vec{\mathbf{E}} &= 4 \pi \rho \\
\nabla \times \vec{\mathbf{E}} +\, \frac{1}{c} \frac{\partial\vec{\mathbf{B}}}{\partial t} &= \vec{\mathbf{0}} \\
\nabla \cdot \vec{\mathbf{B}} &= 0
\end{aligned}
$$

## 9. 水平分割线

---

***

___

## 10. 脚注（Footnotes）

这是一个带脚注的句子[^1]，还有另一个脚注[^note]。

[^1]: 这是第一个脚注的内容。
[^note]: 这是一个命名脚注，可以包含**格式**和`代码`。

## 11. HTML 元素（Raw HTML）

### 折叠内容（Details）
<details>
<summary>点击展开详细内容</summary>

这里是隐藏的内容，支持**Markdown**和普通文本。

- 列表也可以放在里面
- 甚至可以放代码块

</details>

### 其他 HTML
<abbr title="HyperText Markup Language">HTML</abbr> 是缩写示例。

<small>这是小号文字</small>

<div style="border:1px solid #ccc; padding:10px; border-radius:6px;">
这是一个带样式的 div 容器（部分渲染器会过滤 style）。
</div>

## 12. 表情符号与特殊字符

😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇  
❤️ ⭐️ ✅ ❌ ⚠️ 📌 🔗 📝 🚀 🎯

特殊符号：© ® ™ € ¥ £ ± × ÷ ≠ ≤ ≥ ∞ → ← ↑ ↓

## 13. 定义列表（部分渲染器支持）

术语1
: 这是术语1的定义内容。

术语2
: 这是术语2的定义，可以比较长一些。

## 14. 其他常见特性

### 强制换行（两个空格结尾）
这是第一行  
这是第二行（前面有两个空格）

### 转义与特殊情况
\* 转义星号  
\_ 转义下划线  
\[ 转义方括号 \]

### 混合内容示例
> 引用中的列表：
> - 项目 A
> - 项目 B
>
> 引用中的代码：
> ```js
> console.log("Hello from quote");
> ```

---