# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFaceCamera：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5d0fdd71-0009-5de1-a608-13e7ec289344.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5d0fdd71-0009-5de1-a608-13e7ec289344.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFaceCamera · 面向相机

> [rsMenu](./rsMenu) → **视角** → 面向相机

[← 返回命令目录](/commands/)

**功能**：让一排树片或人物配景分别转向当前镜头。物体只绕世界 Z 轴转动，保持直立。

**调用**：在 Rhino 命令行输入 `rsFaceCamera`（命令行交互）

<script setup>
import viewportImage from '../assets/rsFaceCamera/example.svg'
</script>

## 操作示意

俯视示意。橙色表示正面方向。换了出图机位，需要再运行一次。

<ClientShot command :image-src="viewportImage" file="rsFaceCamera-zh.png" alt="rsFaceCamera · 面向相机" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 激活要出图的视口并确定取景。
2. 选择有明确正面的曲面、Brep、网格或图块，确认操作。
3. 从相机视角核对配景。若只有水平面，法线缺少可用于转向的水平分量。

**输出**：将所选对象旋转为面向当前视图摄像机 (仅水平平面内对齐)

**备注**：仅绕世界 Z 轴在平面内旋转；基于包围盒底部中心点与法线方向；适用于 Brep/Mesh/图块(InstanceReference)
