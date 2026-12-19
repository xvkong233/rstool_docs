# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsNurbsFacadeMake2D · NURBS 表皮生成二维线稿

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：从当前视角把NURBS 表皮投影成二维线稿，保留原来的参数对象。

**调用**：在 Rhino 命令行输入 `rsNurbsFacadeMake2D`（命令行交互）

<script setup>
import viewportImage from '../assets/rsNurbsFacadeMake2D/example.svg'
</script>

## 操作示意

左图是三维对象，右图示意投影线稿。先调好视角，再运行 Make2D。

<ClientShot command :image-src="viewportImage" file="rsNurbsFacadeMake2D-zh.png" alt="rsNurbsFacadeMake2D · NURBS 表皮生成二维线稿" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先调整视口到目标投影方向。
2. 选中完整的NURBS 表皮，退出控制点或子对象选择。
3. 在 Rhino 的 Make2D 设置中核对视图和隐藏线，确认生成线稿。

**输出**：从NURBS 表皮生成二维投影线稿，适合立面或轴测出图。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。
