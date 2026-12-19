# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEmbedLinkedBlocks：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/42258e90-2314-5626-8c25-580a4f1dfcab.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/42258e90-2314-5626-8c25-580a4f1dfcab.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEmbedLinkedBlocks · 链接图块转置入

> [rsMenu](./rsMenu) → **图块** → 链接图块转置入

[← 返回命令目录](/commands/)

**功能**：交付文件前把直接链接的图块嵌入模型。共享同一定义的其他实例也会一起解除外链。

**调用**：在 Rhino 命令行输入 `rsEmbedLinkedBlocks`（命令行交互）

<script setup>
import viewportImage from '../assets/rsEmbedLinkedBlocks/example.svg'
</script>

## 操作示意

先检查源文件能否访问，再确认要嵌入的定义及受影响的实例。

<ClientShot command :image-src="viewportImage" file="rsEmbedLinkedBlocks-zh.png" alt="rsEmbedLinkedBlocks · 链接图块转置入" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 确认源文件可以访问，预选直接链接的实例。需要检查整个文档时清空选择。
2. 核对定义名称、来源路径和受影响实例数量，再确认嵌入。
3. 检查未完成项目和剩余外链，再保存文件。

**输出**：把外部链接的块定义嵌入模型，交付文件时保留图块结构。

**备注**：嵌入按共享定义执行。即使只选一个实例，也可能改变其他未选实例的链接关系。
