# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAssignRandomColorToLayer：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/45264b3e-3ce6-501d-825b-b1e13e190fce.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/45264b3e-3ce6-501d-825b-b1e13e190fce.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAssignRandomColorToLayer · 图层随机着色

> [rsMenu](./rsMenu) → **图层** → 图层随机着色

[← 返回命令目录](/commands/)

**功能**：导入模型后一片黑线分不清层次，可以让所有纯黑色本地图层各自换一个随机显示色。

**调用**：在 Rhino 命令行输入 `rsAssignRandomColorToLayer`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAssignRandomColorToLayer/example.svg'
</script>

## 操作示意

图中 A 和 B 原来都是黑色，Frame 是橙色。运行一次就能区分这三层。

<ClientShot command :image-src="viewportImage" file="rsAssignRandomColorToLayer-zh.png" alt="rsAssignRandomColorToLayer · 图层随机着色" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先看图层颜色列，有意保持黑色的图层也会参与。
2. 直接运行命令。在普通着色或线框视图中检查随层显示的对象。

**输出**：纯黑色本地图层获得随机显示色，其他颜色和材质保留。

**备注**：物体没有变色时，检查显示颜色是否随层。需要渲染材质时用 [rsAssignRandomMaterialToLayers](./rsAssignRandomMaterialToLayers)。
