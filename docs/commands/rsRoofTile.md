# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRoofTile：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3a486f1f-d237-5d34-a5c5-8f0b18189a97.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3a486f1f-d237-5d34-a5c5-8f0b18189a97.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRoofTile · 屋顶瓦生成

> [rsMenu](./rsMenu) → **建筑** → 屋顶瓦生成

[← 返回命令目录](/commands/)

**功能**：在一张屋面上铺筒板瓦或片瓦。参考线决定从哪里分列，瓦间距决定排得多密。

**调用**：在 Rhino 命令行输入 `rsRoofTile`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRoofTile/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「确定参考线」和「检查方向和间距」的说明。

<ClientShot command :image-src="viewportImage" file="rsRoofTile-zh.png" alt="rsRoofTile · 屋顶瓦生成" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一张屋顶曲面，或从多重曲面中选一个子面。
2. 选择一条完整的参考曲线。工具沿线取点，在垂直于参考线的方向截取屋面来排瓦。
3. 在命令行选瓦型，再按文档单位设瓦间距。确认这一坡的排列方向后再做下一坡。

## 效果示例

![rsRoofTile 基础曲面选取](../assets/rsRoofTile/image1.png)
*命令行流程（步骤 1）：拾取一片屋顶曲面作为瓦片附着的基础面；图中所示为尚未选取参考曲线时的基础曲面轮廓*

![rsRoofTile 瓦片阵列生成结果](../assets/rsRoofTile/image2.png)
*沿参考线分列后生成的屋面瓦。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 瓦型 | Tile type | 设置 | 筒板瓦 | 筒板瓦 / 片瓦 | 选择瓦片形式。 |
| 瓦间距 | Tile spacing | 设置 | 相当于 0.2 m | 正值 | 毫米文件中 200 表示 20 厘米。 |

**输出**：按参考线和间距生成的屋面瓦片。
