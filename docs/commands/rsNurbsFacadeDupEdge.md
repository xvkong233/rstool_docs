# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsNurbsFacadeDupEdge · 复制NURBS 表皮边线

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：复制NURBS 表皮的三维构件边线，作为定位或放样的参考。

**调用**：在 Rhino 命令行输入 `rsNurbsFacadeDupEdge`（命令行交互）

<script setup>
import viewportImage from '../assets/rsNurbsFacadeDupEdge/example.svg'
</script>

## 操作示意

右图用橙色表示可以提取的三维边线。需要平面线稿时，改用 [Make2D](./rsNurbsFacadeMake2D)。

<ClientShot command :image-src="viewportImage" file="rsNurbsFacadeDupEdge-zh.png" alt="rsNurbsFacadeDupEdge · 复制NURBS 表皮边线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中完整的NURBS 表皮，退出控制点或子对象选择。
2. 按 DupEdge 提示完成复制。读取的是构件边线，可以在三维视图中检查曲线位置。

**输出**：从NURBS 表皮的构件几何提取边线，供放样、定位或深化使用。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。
