# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsMeshFacadeDupEdge · 复制网格表皮边线

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：把网格表皮的每条拓扑边都复制成直线，内部边也会保留。

**调用**：在 Rhino 命令行输入 `rsMeshFacadeDupEdge`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMeshFacadeDupEdge/example.svg'
</script>

## 操作示意

图中对角线也会被提取。只想取外圈和开口时用 [DupBorder](./rsMeshFacadeDupBorder)。

<ClientShot command :image-src="viewportImage" file="rsMeshFacadeDupEdge-zh.png" alt="rsMeshFacadeDupEdge · 复制网格表皮边线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中完整的网格表皮，退出控制点或子对象选择。
2. 运行命令后检查内部边和开口周围的线段。

**输出**：提取网格表皮的全部拓扑边，包含内部边，每条网格边生成一条直线。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。
