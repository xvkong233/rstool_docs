# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallAutoJoin：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c724088b-7f74-5c21-bfdd-4fea7857c5d0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c724088b-7f74-5c21-bfdd-4fea7857c5d0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallAutoJoin · 墙体自动交接

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

**功能**：重新计算相交智能墙的连接，清理交点处多出的墙边线。

**调用**：在 Rhino 命令行输入 `rsWallAutoJoin`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallAutoJoin/example.svg'
</script>

## 操作示意

以 T 形交接为例。选中交点附近的墙，重建后检查支墙与主墙的接缝。

<ClientShot command :image-src="viewportImage" file="rsWallAutoJoin-zh.png" alt="rsWallAutoJoin · 墙体自动交接" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择需要自动交接的同维度智能墙。
2. 回车执行并查看交接结果。

**输出**：更新后的智能墙与原有关联对象。

**备注**：旧 rsWall2DAutoJoin 的功能已合并。二维墙和三维墙请分开处理，菜单入口见 [rsWallReconnect](./rsWallReconnect)。
