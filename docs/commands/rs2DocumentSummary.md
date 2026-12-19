# <span class="rstool-command-icon rstool-command-icon--heading" title="rs2DocumentSummary：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/460013ae-90da-5410-ba9c-938fc9bb373f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/460013ae-90da-5410-ba9c-938fc9bb373f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rs2DocumentSummary · 当前文档概要

> [rsMenu](./rsMenu) → **2.0 与工具列** → 当前文档概要

[← 返回命令目录](/commands/)

**功能**：发送模型前，快速核对当前文档的文件名、编号、对象数量和单位。

**调用**：在 Rhino 命令行输入 `rs2DocumentSummary`（命令行交互）

<script setup>
import viewportImage from '../assets/rs2DocumentSummary/example.svg'
</script>

## 操作示意

下图以两个不同单位的文件为例。命令每次只报告当前文档。

<ClientShot command :image-src="viewportImage" file="rs2DocumentSummary-zh.png" alt="rs2DocumentSummary · 当前文档概要" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先切换到要检查的文档，再运行命令。对照文件名和单位，确认后再发送模型。
2. 在 Rhino 命令历史里查看返回信息。

**输出**：读取当前文档编号、文件名、对象数量和模型单位，便于区分多开的文件。

**备注**：连接排查详见[安装与连接](./installation/)。
