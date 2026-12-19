# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallRemoveHole：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/2872ff54-efe1-54ca-a913-24676dd290c9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/2872ff54-efe1-54ca-a913-24676dd290c9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallRemoveHole · 墙体去洞

> [rsMenu](./rsMenu) → **建筑** → 墙体去洞

[← 返回命令目录](/commands/)

**功能**：一次填回所选三维墙上的自由布尔洞口，保留门、窗和电梯洞口。已删除的切割实体不会恢复。

**调用**：在 Rhino 命令行输入 `rsWallRemoveHole`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallRemoveHole/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「先看有几个洞」和「整墙恢复」的说明。

<ClientShot command :image-src="viewportImage" file="rsWallRemoveHole-zh.png" alt="rsWallRemoveHole · 墙体去洞" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中需要恢复的三维墙。注意，命令会填回这堵墙上的全部自由洞口。
2. 如果还要保留个别洞口，先准备好重做这些洞口的切割实体。
3. 按 Enter 后核对墙面、门窗和电梯洞口。

**输出**：移除自由布尔洞口后的三维智能墙。

**备注**：该命令不是删除门窗。需要取消门窗或电梯洞口，应移动或删除对应门窗／电梯对象。也可在 rsWall 三维面板点击“取消开洞”。
