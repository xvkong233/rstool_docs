# <span class="rstool-command-icon rstool-command-icon--heading" title="rsExplodeNestedBlocks：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/dd89ce33-660e-5e57-9cf4-a6d0ba4186b8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/dd89ce33-660e-5e57-9cf4-a6d0ba4186b8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsExplodeNestedBlocks · 炸开嵌套块

> 模块：辅助工具 / 块操作

[← 返回命令目录](/commands/)

**功能**：逐层炸开嵌套图块，可只处理预先选中的实例。

**调用**：在 Rhino 命令行输入 `rsExplodeNestedBlocks`（命令行交互）

**交互流程**：

1. 先选中要拆开的图块实例，再运行命令。
2. 没有预选时会提示全图处理数量。需要局部处理就取消并重新选择。

**备注**：要解除外部文件依赖并保留图块结构，使用 [外链图块转嵌入](./rsEmbedLinkedBlocks)。
