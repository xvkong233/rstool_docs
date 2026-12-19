# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHatchPlanarSurfaces：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c78eca67-6b48-51fe-992a-f0154e9d56a8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c78eca67-6b48-51fe-992a-f0154e9d56a8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHatchPlanarSurfaces · 平面填充

> [rsMenu](./rsMenu) → **出图** → 平面填充

[← 返回命令目录](/commands/)

**功能**：把平面转成实心填充，适合做剖面黑填。默认会删除完整转换的原件，需要保留建模用的面时请先关闭「删除原始面」。

**调用**：在 Rhino 命令行输入 `rsHatchPlanarSurfaces`（命令行交互）

<script setup>
import viewportImage from '../assets/rsHatchPlanarSurfaces/example.svg'
</script>

## 操作示意

以带洞口的板为例，检查填充有没有越过内边界。

<ClientShot command :image-src="viewportImage" file="rsHatchPlanarSurfaces-zh.png" alt="rsHatchPlanarSurfaces · 平面填充" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选取平面或多重曲面，检查命令行的删除选项。
2. 确认后逐面转换，检查平面上的孔洞以及保留下来的原件。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 删除原始面 | Delete source | 选项 | 是 | 是 / 否 | 全部面成功转换后才删除对应原件。 |

**输出**：在当前图层生成实心填充。

**备注**：逐面检查平面性。原件只有部分面转换成功时会保留，例如同时含有平面和弧面的构件。
