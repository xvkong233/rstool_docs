# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallReconnect：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0c941e31-6c47-56e0-8918-6da111c14cb3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0c941e31-6c47-56e0-8918-6da111c14cb3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallReconnect · 重建墙体交接

> [rsMenu](./rsMenu) → **建筑** → 重建墙体交接

[← 返回命令目录](/commands/)

**功能**：移动墙、改墙厚后，如果墙角还留着缺口或多出一截，选中交点周围的墙，重新计算交接。

**调用**：在 Rhino 命令行输入 `rsWallReconnect`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallReconnect/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「找残留边线」和「重建交接」的说明。

<ClientShot command :image-src="viewportImage" file="rsWallReconnect-zh.png" alt="rsWallReconnect · 重建墙体交接" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择需要修复的同维度智能墙。
2. 回车重新计算，检查交点两侧的墙边线是否接顺。

**输出**：更新后的智能墙与原有关联对象。

**备注**：旧 rsWall2DReconnect 已合并为此入口。

统一入口按所选墙真实二维／三维身份工作，混选不同维度会拒绝。

两堵墙端头还没碰到时，先用 [rsWallConnect](./rsWallConnect)。要指定斜接或平接，改用 [rsWallJoint](./rsWallJoint)。
