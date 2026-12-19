# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveProject：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9c8d504c-6225-50d8-a17e-51e1e49a6635.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9c8d504c-6225-50d8-a17e-51e1e49a6635.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveProject · 投影移动

> [rsMenu](./rsMenu) → **变动** → 投影移动

[← 返回命令目录](/commands/)

**功能**：把一批树或灯杆各自竖直移动到地形表面，保留平面位置。

**调用**：在 Rhino 命令行输入 `rsMoveProject`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMoveProject/example.svg'
</script>

## 操作示意

先向世界正 Z 方向找交点，找不到才向下找。重叠楼板要先确认目标。

<ClientShot command :image-src="viewportImage" file="rsMoveProject-zh.png" alt="rsMoveProject · 投影移动" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择要移动的物体，再选目标曲面、网格或 SubD。
2. 先沿世界 +Z 查找交点，未命中才向 −Z 查找。完成后核对未命中数量。

**输出**：从每个物体的世界包围盒底部中心沿 Z 轴投射，将其落到目标表面。

**备注**：上下都有目标面时，优先使用上方的交点。未命中的物体保留在原处。
