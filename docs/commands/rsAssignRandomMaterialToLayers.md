# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAssignRandomMaterialToLayers：右键点击 rsAssignRandomColorToLayer 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/45264b3e-3ce6-501d-825b-b1e13e190fce.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/45264b3e-3ce6-501d-825b-b1e13e190fce.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAssignRandomMaterialToLayers · 按图层随机赋材质

> [rsMenu](./rsMenu) → **图层** → 按图层随机赋材质

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsAssignRandomColorToLayer](./rsAssignRandomColorToLayer) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：想在渲染视图里快速区分不同层的建筑体量，可以给还没材质的本地图层各配一个随机颜色材质。

**调用**：在 Rhino 命令行输入 `rsAssignRandomMaterialToLayers`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAssignRandomMaterialToLayers/example.svg'
</script>

## 操作示意

图里横线表示还没指定材质。右图 A 和 B 多了材质，Frame 仍使用原来的 M1。

<ClientShot command :image-src="viewportImage" file="rsAssignRandomMaterialToLayers-zh.png" alt="rsAssignRandomMaterialToLayers · 按图层随机赋材质" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 检查图层的材质列。命令运行后会直接给所有符合条件的本地图层分配材质。
2. 切到渲染模式，查看材质随层的物体。可在材质列表中查找以 RM- 开头的名称。

**输出**：按图层完整路径命名新材质，已有材质的层保持不变。

**备注**：直接指定了对象材质的物体不会跟随图层变化。只想改显示色，用 [rsAssignRandomColorToLayer](./rsAssignRandomColorToLayer)。
