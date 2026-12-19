# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallDetach：右键点击 rsWallAttach 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e21649df-5d5d-5e77-a74a-69e4012b171d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e21649df-5d5d-5e77-a74a-69e4012b171d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallDetach · 解除附着

> [rsMenu](./rsMenu) → **建筑** → 解除附着

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsWallAttach](./rsWallAttach) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：解除墙或幕墙对楼板、曲面的附着。例如换屋顶时，只解除顶部，墙脚仍可跟随楼板。

**调用**：在 Rhino 命令行输入 `rsWallDetach`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallDetach/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「找已附着的端部」和「恢复墙顶」的说明。

<ClientShot command :image-src="viewportImage" file="rsWallDetach-zh.png" alt="rsWallDetach · 解除附着" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择已用 rsWallAttach 附着的墙或幕墙。
2. 在命令行选 Top（顶部）、Base（底部）或 Both（两端）。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 解除附着的位置 | End | 选项 |  | Top / Base / Both | 只想改墙顶时选 Top，墙底的附着会保留。Both 同时解除两端。 |

**输出**：去掉所选部位的附着关系，恢复该部位附着前的轮廓。

**备注**：只解除一端时，对侧附着照常保留。重新贴合其他目标面可用 [rsWallAttach](/commands/rsWallAttach)。
