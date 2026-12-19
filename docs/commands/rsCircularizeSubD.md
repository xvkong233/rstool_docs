# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCircularizeSubD：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/45f4b7b0-ada6-533b-94c4-914c8db8b138.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/45f4b7b0-ada6-533b-94c4-914c8db8b138.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCircularizeSubD · SubD 圆形化

> [rsMenu](./rsMenu) → **SubD 辅助** → SubD 圆形化

[← 返回命令目录](/commands/)

**功能**：把歪斜的 SubD 孔口或端部整理成圆形。已有的控制网继续使用，省去重画一圈边。

**调用**：在 Rhino 命令行输入 `rsCircularizeSubD`（命令行交互）

<script setup>
import viewportImage from '../assets/rsCircularizeSubD/example.svg'
</script>

## 操作示意

左边是八点闭环，右边是圆形化后的控制点。虚线辅助对照圆周，实线是控制边。

<ClientShot command :image-src="viewportImage" file="rsCircularizeSubD-zh.png" alt="rsCircularizeSubD · SubD 圆形化" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择同一片区域的 SubD 顶点、边或面。只选点或边时，围成一条没有分叉的闭环。
2. 按回车，命令按连通区域分别拟合平面并调整控制点。
3. 对照控制网和光滑显示，检查开口周围的面有没有被挤扁。

**输出**：直接修改 SubD，命令行报告处理的区域和控制点数量。

**备注**：每个区域至少需要三个点。遇到无法拟合的提示，检查选区是否缺边、自交或接近一条直线。
