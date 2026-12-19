# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallTrim：右键点击 rsWallExtend 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f932fdaf-631b-543f-a6df-30a5680999b6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f932fdaf-631b-543f-a6df-30a5680999b6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallTrim · 修剪墙体

> [rsMenu](./rsMenu) → **建筑** → 修剪墙体

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsWallExtend](./rsWallExtend) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：用一堵墙作边界，剪掉越过边界的墙段。点选时点要删的部分，可以一次处理多堵墙。

**调用**：在 Rhino 命令行输入 `rsWallTrim`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallTrim/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「点多余的一侧」和「保留另一侧」的说明。

<ClientShot command :image-src="viewportImage" file="rsWallTrim-zh.png" alt="rsWallTrim · 修剪墙体" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先选择一堵边界墙。
2. 在边界外侧逐一点击要剪掉的墙段，或框选多段。检查选取的是多余的一侧。
3. 回车一次提交本批修剪。

**输出**：更新后的智能墙与原有关联对象。

**备注**：不能删除或切穿门窗、电梯完整占宽。无实际相交或重合无法判断时会拒绝。

统一入口按所选墙真实二维／三维身份工作，混选不同维度会拒绝。
