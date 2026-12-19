# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsNurbsFacadeDupBorder · 复制NURBS 表皮边界

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：沿NURBS 表皮的开放边界复制曲线，给开口收边或定位。

**调用**：在 Rhino 命令行输入 `rsNurbsFacadeDupBorder`（命令行交互）

<script setup>
import viewportImage from '../assets/rsNurbsFacadeDupBorder/example.svg'
</script>

## 操作示意

以一块连续的开放表皮为例。需要内部边线时用 [DupEdge](./rsNurbsFacadeDupEdge)。

<ClientShot command :image-src="viewportImage" file="rsNurbsFacadeDupBorder-zh.png" alt="rsNurbsFacadeDupBorder · 复制NURBS 表皮边界" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中完整的NURBS 表皮，退出控制点或子对象选择。
2. 按提示完成 DupBorder。封闭单元可能没有裸边，需要全部构件边线时用 [DupEdge](./rsNurbsFacadeDupEdge)。

**输出**：沿NURBS 表皮上开放的边界生成曲线，适合提取开口和收边线。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。
