# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSectionBoxToggle：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/46422bca-0f24-5f9c-9053-1c538e711fbc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/46422bca-0f24-5f9c-9053-1c538e711fbc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSectionBoxToggle · 开关剖切框

> [rsMenu](./rsMenu) → **辅助** → 开关剖切框

[← 返回命令目录](/commands/)

**功能**：临时关闭剖切看全楼，再切回刚才的剖切位置，盒子的大小和位置都会保留。

**调用**：在 Rhino 命令行输入 `rsSectionBoxToggle`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSectionBoxToggle/example.svg'
</script>

## 操作示意

橙色为启用，灰色为关闭。要单独切换一个盒子，先只选这一个。

<ClientShot command :image-src="viewportImage" file="rsSectionBoxToggle-zh.png" alt="rsSectionBoxToggle · 开关剖切框" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 命令行运行 rsSectionBoxToggle
2. 选择要临时关闭或恢复剖切的 Section Box（点选或框选主控盒，支持运行前预选，可多选）
3. 命令自动判断：选区内只要有仍启用的，本次统一关闭；选区全部已关闭时再运行则统一恢复
4. 主控盒颜色随状态切换（启用=橙色，关闭=灰色），剖切显示即时更新

**输出**：不改变几何：仅切换 Section Box 剖切显示的启用/关闭状态，主控盒对象保留（仍可移动、旋转、缩放、复制与撤销）

**备注**：请先用 [rsSectionBox](./rsSectionBox) 创建剖切盒。关闭剖切后主控盒仍保留，再次启用时不必重新框选范围。
