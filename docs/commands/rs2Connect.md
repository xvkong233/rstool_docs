# <span class="rstool-command-icon rstool-command-icon--heading" title="rs2Connect：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rs2Connect · 连接客户端

> [rsMenu](./rsMenu) → **2.0 与工具列** → 连接客户端

[← 返回命令目录](/commands/)

**功能**：当工具提示客户端未连接时，用它重新请求连接并检查授权。

**调用**：在 Rhino 命令行输入 `rs2Connect`（命令行交互）

<script setup>
import viewportImage from '../assets/rs2Connect/example.svg'
</script>

## 操作示意

先登录客户端，再回到当前 Rhino 窗口操作。

<ClientShot command :image-src="viewportImage" file="rs2Connect-zh.png" alt="rs2Connect · 连接客户端" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 保持客户端运行，确认登录账号和设备授权。
2. 运行 rs2Connect，在命令历史里等候结果。
3. 提示授权有效后，重新执行刚才的命令。仍未连接时用 [rs2Status](./rs2Status) 查看状态。

**输出**：请求连接本机 RSTool 客户端并检查当前授权。

**备注**：连接排查详见[安装与连接](./installation/)。
