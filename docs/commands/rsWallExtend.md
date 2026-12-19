# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallExtend：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f932fdaf-631b-543f-a6df-30a5680999b6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f932fdaf-631b-543f-a6df-30a5680999b6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallExtend · 墙体延伸

> [rsMenu](./rsMenu) → **建筑** → 墙体延伸

[← 返回命令目录](/commands/)

**功能**：把一排隔墙接到走廊墙上。先选作为终点的墙，再点选或框选要延伸的墙。

**调用**：在 Rhino 命令行输入 `rsWallExtend`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallExtend/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「先定目标」和「延伸到位」的说明。

<ClientShot command :image-src="viewportImage" file="rsWallExtend-zh.png" alt="rsWallExtend · 墙体延伸" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先选择目标墙，再选择需要延伸的同维度墙。
2. 点选可指定靠近的延伸端，框选由系统判断可延伸端。
3. 回车执行，查看无法处理墙体的跳过提示。

**输出**：更新后的智能墙与原有关联对象。

**备注**：旧 rsWall2dExtend 已合并。目标墙不作为待延伸墙重复处理。

统一入口按所选墙真实二维／三维身份工作，混选不同维度会拒绝。
