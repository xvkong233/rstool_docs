# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairMake2D：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/af4c5c1e-7f18-55d3-9069-a620b9b99b59.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/af4c5c1e-7f18-55d3-9069-a620b9b99b59.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairMake2D · 楼梯二维投影

> [rsMenu](./rsMenu) → **建筑** → 楼梯二维投影

[← 返回命令目录](/commands/)

**功能**：从三维楼梯生成二维投影线稿，适合立面或轴测出图。

**调用**：在 Rhino 命令行输入 `rsStairMake2D`（命令行交互）

<script setup>
import viewportImage from '../assets/rsStairMake2D/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「先定视角」和「检查二维线稿」的说明。

<ClientShot command :image-src="viewportImage" file="rsStairMake2D-zh.png" alt="rsStairMake2D · 楼梯二维投影" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先调整视口到目标投影方向。
2. 先退出控制点和子对象选择，选中要读取的完整三维楼梯。
3. 在 Rhino 的 Make2D 设置中核对视图和隐藏线，确认生成线稿。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。

要跟着楼梯参数修改平面表达，可在楼梯属性里切换二维。要在图纸上单独补线、改线，则在目标视口运行本命令。
