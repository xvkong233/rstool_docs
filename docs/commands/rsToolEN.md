# <span class="rstool-command-icon rstool-command-icon--heading" title="rsToolEN：右键点击 rsToolCN 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a51b1912-de56-59f8-987c-27735d704889.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a51b1912-de56-59f8-987c-27735d704889.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsToolEN · 切换英文工具列

> [rsMenu](./rsMenu) → **2.0 与工具列** → 切换英文工具列

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsToolCN](./rsToolCN) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：切换到英文工具列，保留 Rhino 原来的界面语言。

**调用**：在 Rhino 命令行输入 `rsToolEN`（命令行交互）

<script setup>
import viewportImage from '../assets/rsToolEN/example.svg'
</script>

## 操作示意

点语言按钮的右键，也可以直接输入 rsToolEN。图中橙点表示鼠标按键。

<ClientShot command :image-src="viewportImage" file="rsToolEN-zh.png" alt="rsToolEN · 切换英文工具列" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在 Rhino 命令行输入 rsToolEN，或用右键点击语言按钮。
2. 英文工具列显示后，直接点击需要的工具；下次用 `rsToolStart` 会优先沿用这个语言。

**输出**：显示 RSTool 2.0 英文工具列，并记住本机的语言选择。

**备注**：只切换工具列语言，不改变 Rhino 的界面语言。中文工具列使用 `rsToolCN`。
