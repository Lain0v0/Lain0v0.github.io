---
title: "这是一个测试文章"
description: "主要是为了测试stack主题的文章以及各种部件的使用效果"
date: "2024-11-08T15:30:32+08:00"
updatedAt: "2025-03-25T16:40:16+08:00"
tags: ["测试"]
slug: "test"
cover: "/covers/test.webp"
---
普通文字有什么效果呢

## 大标题

- 带序列的呢

<details>
<summary>展开</summary>

这是要被折叠的内容

</details>


### 中标题
```python
from typing import Iterator

# This is an example
class Math:
    @staticmethod
    def fib(n: int) -> Iterator[int]:
        """Fibonacci series up to n."""
        a, b = 0, 1
        while a < n:
            yield a
            a, b = b, a + b

result = sum(Math.fib(42))
print(f"The answer is {result}")
```

#### 小标题
<div class="video-wrapper">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1SV4y1q7TL&page=1&high_quality=1&as_wide=1&autoplay=0" title="Bilibili 视频" scrolling="no" frameborder="0" allowfullscreen="true"></iframe>
</div>