# <span class="rstool-command-icon rstool-command-icon--heading" title="rs2Status：右键点击 rs2Connect 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rs2Status · 连接状态

> [rsMenu](./rsMenu) → **2.0 与工具列** → 连接状态

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rs2Connect](./rs2Connect) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：客户端没响应，或多开 Rhino 时不确定连的是哪个窗口，可以先查这里。

**调用**：在 Rhino 命令行输入 `rs2Status`（命令行交互）

<script setup>
import viewportImage from '../assets/rs2Status/example.svg'
</script>

## 操作示意

在命令历史里依次看连接状态、实例和文档编号、日志位置。下图为示意。

<ClientShot command :image-src="viewportImage" file="rs2Status-zh.png" alt="rs2Status · 连接状态" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在 Rhino 命令历史里查看返回信息。
2. 如提示正在初始化，等 Rhino 空闲后再查。若客户端未连接，先登录，再运行 [rs2Connect](./rs2Connect)。

**输出**：查看 RSTool 的连接状态、Rhino 实例、活动文档编号和日志位置。

**备注**：连接排查详见[安装与连接](./installation/)。
