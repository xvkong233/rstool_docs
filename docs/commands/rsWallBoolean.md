# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallBoolean：右键点击 rsWallRemoveHole 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/2872ff54-efe1-54ca-a913-24676dd290c9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/2872ff54-efe1-54ca-a913-24676dd290c9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallBoolean · 墙体布尔开洞

> [rsMenu](./rsMenu) → **建筑** → 墙体布尔开洞

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsWallRemoveHole](./rsWallRemoveHole) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：用闭合实体在三维墙上开异形洞口。成功切到墙体的实体会被删除，需要保留原形状时请先复制一份。

**调用**：在 Rhino 命令行输入 `rsWallBoolean`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallBoolean/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「准备切割实体」和「检查自由洞口」的说明。

<ClientShot command :image-src="viewportImage" file="rsWallBoolean-zh.png" alt="rsWallBoolean · 墙体布尔开洞" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择要开洞的三维墙，按 Enter。
2. 选择与墙相交的闭合切割实体，按 Enter 开洞。
3. 检查洞口。只想把自由洞口填回去，可以用 rsWallRemoveHole。

**输出**：带自由洞口的三维智能墙。

**备注**：也可以在 [rsWall](./rsWall) 的三维面板点“布尔开洞”。[取消开洞](./rsWallRemoveHole) 不会找回已删除的切割物。

例如做圆形通风洞，先让实心圆柱完整穿过墙厚，再选墙、选圆柱。需要带窗框的拱窗，改用 [rsWindow](./rsWindow) 的轮廓建窗。
