# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallConnect：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/30a507e6-1a76-5519-bcf5-ba291eb8c4d9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/30a507e6-1a76-5519-bcf5-ba291eb8c4d9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallConnect · 墙体连接

> [rsMenu](./rsMenu) → **建筑** → 墙体连接

[← 返回命令目录](/commands/)

**功能**：把两堵直墙的端头接到同一个交点，也能让幕墙端头在墙面或另一段幕墙上收口。

**调用**：在 Rhino 命令行输入 `rsWallConnect`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallConnect/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「点要留下的一侧」和「检查转角」的说明。

<ClientShot command :image-src="viewportImage" file="rsWallConnect-zh.png" alt="rsWallConnect · 墙体连接" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 普通墙先后点两堵墙要保留的一侧。两堵墙都要是二维，或都是三维。
2. 做幕墙收口时先点幕墙端头，再选承接墙面或与它相接的三维直幕墙。
3. 按命令行提示用 Gap 设留缝，直幕墙可用 Alignment 调对齐。核对预览后回车。要取消已有收口，选 Detach。

**输出**：更新后的智能墙与原有关联对象。

**备注**：两堵普通墙各自保留，三维墙在高度上要有重叠。两段直幕墙相接时，检查基线端点是否相接、顶底标高是否分别一致，转角要留得下立柱。

普通墙已经相交，只想改斜接或平接时，用 [rsWallJoint](./rsWallJoint)。
