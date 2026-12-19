# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDiamondMesh：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/69eceea0-1e41-58b0-8765-200665454d0f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/69eceea0-1e41-58b0-8765-200665454d0f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDiamondMesh · 菱形网格

> [rsMenu](./rsMenu) → **网格** → 菱形网格

[← 返回命令目录](/commands/)

**功能**：将纵横排列的网格改成斜向分格，适合试做菱形幕墙和网壳。

**调用**：在 Rhino 命令行输入 `rsDiamondMesh`（命令行交互）

<script setup>
import viewportImage from '../assets/rsDiamondMesh/result.png'
</script>

## 效果对比

对照左图的原始边，右图的斜线穿过相邻边的中点。

<ClientShot command :image-src="viewportImage" file="rsDiamondMesh-zh.png" alt="rsDiamondMesh · 菱形网格" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一张网格，确认生成。
2. 打开网格边线，检查分格方向和开放边界处的补面。

## 效果示例

![原来的分格沿漏斗纵横排列。](../assets/rsDiamondMesh/image1.png)
*原来的分格沿漏斗纵横排列。*

![斜向网格在漏斗口逐渐收窄。](../assets/rsDiamondMesh/image2.png)
*斜向网格在漏斗口逐渐收窄。*

**输出**：新建菱形网格并隐藏输入。

**备注**：原网格拉得越长，菱形也会越瘦。需要控制分格比例时，先调整原网格。
