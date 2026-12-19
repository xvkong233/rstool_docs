# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDualMesh：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ff71dd5b-d76d-54e3-aa06-173201f13f54.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ff71dd5b-d76d-54e3-aa06-173201f13f54.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDualMesh · 对偶网格

> [rsMenu](./rsMenu) → **网格** → 对偶网格

[← 返回命令目录](/commands/)

**功能**：围绕原来的顶点重新分格。原来几块面交汇的地方，现在会变成一块新面，适合试做多边形表皮。

**调用**：在 Rhino 命令行输入 `rsDualMesh`（命令行交互）

<script setup>
import viewportImage from '../assets/rsDualMesh/result.png'
</script>

## 效果对比

沿着左图的一个顶点，看看右图中相邻面的中心如何围成一圈。

<ClientShot command :image-src="viewportImage" file="rsDualMesh-zh.png" alt="rsDualMesh · 对偶网格" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张网格，打开网格边线显示。
2. 确认后检查交点密集处，再看开放边界的补面。

**输出**：新建对偶网格，原件隐藏。

**备注**：想让分格沿斜向延伸，可以对同一份原网格试试 [rsDiamondMesh](./rsDiamondMesh)。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116403864606637&bvid=BV1DrQ3ByEQz&cid=37507697272&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 对偶网格（Dual Mesh）演示教学（B 站）"></iframe>
*RsTool · 对偶网格（Dual Mesh）演示教学（B 站）*
