# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHotbox：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHotbox · Hotbox 热盒

> [rsMenu](./rsMenu) → **辅助** → Hotbox 热盒

[← 返回命令目录](/commands/)

**功能**：在光标旁打开常用命令菜单，从主方向进入子菜单，减少来回找工具列的操作。

**调用**：在 Rhino 命令行输入 `rsHotbox`（命令行交互）

<script setup>
import viewportImage from '../assets/rsHotbox/image1.png'
</script>

## 视口示例

图为早期布局示例。实际方向和触发键以 [rsHotboxSettings](./rsHotboxSettings) 中启用的方案为准。

<ClientShot command :image-src="viewportImage" file="rsHotbox-zh.png" alt="rsHotbox · Hotbox 热盒" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 将焦点放回 Rhino 视口，运行命令。要用快捷键呼出，先在设置里启用监听并查看触发方式。
2. 指向一个方向展开子菜单。点击命令，或在按住呼出模式下指向命令后松开按键。
3. 按 Esc 或右键收起。

**输出**：在当前视口调用选中的命令。

**备注**：在 [rsHotboxSettings](./rsHotboxSettings) 里可以改触发键、菜单样式和方案，也可以选择是否在执行前取消当前 Rhino 命令。
