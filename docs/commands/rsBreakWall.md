# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBreakWall：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ef98a9e2-5588-5b18-99a8-4914e65532c5.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ef98a9e2-5588-5b18-99a8-4914e65532c5.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBreakWall · 打断墙体

> [rsMenu](./rsMenu) → **建筑** → 打断墙体

[← 返回命令目录](/commands/)

**功能**：在轴线指定位置打断二维或三维智能墙，保留合法门窗宿主关系。

**调用**：在 Rhino 命令行输入 `rsBreakWall`（命令行交互）

<script setup>
import viewportImage from '../assets/rsBreakWall/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「指定断点」和「两段独立」的说明。

<ClientShot command :image-src="viewportImage" file="rsBreakWall-zh.png" alt="rsBreakWall · 打断墙体" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一堵智能墙。
2. 沿墙轴线指定断点。比如只改门右边那段墙的厚度，就把断点放在门洞外侧，避开整个门框范围。
3. 检查断开的两段能否分别选取，再调整需要修改的那一段。

**输出**：更新后的智能墙与原有关联对象。

**备注**：打断点不能穿过门窗或电梯完整占宽。旧 rsBreakWall2D 已合并。

统一入口按所选墙真实二维／三维身份工作，混选不同维度会拒绝。
