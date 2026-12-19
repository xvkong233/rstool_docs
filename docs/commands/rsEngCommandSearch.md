# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEngCommandSearch：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/94337e39-e62c-58c6-8ac4-81fe5579984d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/94337e39-e62c-58c6-8ac4-81fe5579984d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEngCommandSearch · 搜索中英文命令

> [rsMenu](./rsMenu) → **辅助** → 搜索中英文命令

[← 返回命令目录](/commands/)

**功能**：记得中文用途却忘了英文命令时，输入关键词查工具，再用列表序号直接运行。

**调用**：在 Rhino 命令行输入 `rsEngCommandSearch`（命令行交互）

<script setup>
import viewportImage from '../assets/rsEngCommandSearch/example.svg'
</script>

## 操作示意

示意图只表示查找顺序。序号以这次命令行返回的列表为准。

<ClientShot command :image-src="viewportImage" file="rsEngCommandSearch-zh.png" alt="rsEngCommandSearch · 搜索中英文命令" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 输入中文或英文关键词，查看结果中的命令名和右键入口提示。
2. 交互搜索从 1 开始编号。输入屏幕上的序号，按提示运行对应工具。

**输出**：按命令名、菜单名、工具列别名或说明搜索，也支持多个关键词。

**备注**：旧脚本仍使用工具列原顺序和从 0 开始的编号。
