# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveProject：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9c8d504c-6225-50d8-a17e-51e1e49a6635.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9c8d504c-6225-50d8-a17e-51e1e49a6635.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveProject · 工程移动

> 模块：几何 / 对象变换

[← 返回命令目录](/commands/)

**功能**：从每个物体的世界包围盒底部中心沿 Z 轴投射，将其落到目标表面。

**调用**：在 Rhino 命令行输入 `rsMoveProject`（命令行交互）

**交互流程**：

1. 选择要移动的物体，再选目标曲面、网格或 SubD。
2. 先沿世界 +Z 查找交点，未命中才向 −Z 查找。完成后核对未命中数量。

**备注**：上下都有目标面时，优先使用上方的交点。未命中的物体保留在原处。
