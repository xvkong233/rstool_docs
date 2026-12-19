# <span class="rstool-command-icon rstool-command-icon--heading" title="rsOldTownRoof：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d4393881-7043-534e-99d5-9cc65a6159b0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d4393881-7043-534e-99d5-9cc65a6159b0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsOldTownRoof · 老镇屋顶

> [rsMenu](./rsMenu) → **建筑** → 老镇屋顶

[← 返回命令目录](/commands/)

**功能**：从水平闭合轮廓生成坡屋顶。先确定屋顶在平面上的边界，再用坡度控制起坡高度。

**调用**：在 Rhino 命令行输入 `rsOldTownRoof`（命令行交互）

<script setup>
import viewportImage from '../assets/rsOldTownRoof/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「平面轮廓」和「坡面与屋脊」的说明。

<ClientShot command :image-src="viewportImage" file="rsOldTownRoof-zh.png" alt="rsOldTownRoof · 老镇屋顶" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在同一屋顶轮廓上检查是否有缺口、重叠边或高低错开的顶点。
2. 选择 1 到 64 条平行于世界 XY 平面的闭合轮廓。曲线会按折线处理。
3. 输入坡度角，例如 30 度。生成后检查屋脊和凹角处的交接。

## 效果示例

![rsOldTownRoof 老镇屋顶生成结果](../assets/rsOldTownRoof/image1.png)
*命令行流程：拾取一条或多条闭合平面多段线作为屋顶轮廓 → 命令行输入坡度（度数）→ 沿各多段线自动生成坡屋顶，并自动封洞、合并相邻共面屋顶*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 坡度 | Pitch | 角度 | 30° | 0.1°–89° | 输入角度，不用坡度百分比。 |

**输出**：由所选轮廓生成的坡屋顶。

**备注**：挑檐宽度可以先在平面轮廓上留好。还要铺瓦时，接着用 [rsRoofTile](./rsRoofTile) 分坡面处理。
