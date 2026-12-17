# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectSubDEdgeDirection：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9bd0119e-e2ab-5aa4-9eba-9461a5589bd6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9bd0119e-e2ab-5aa4-9eba-9461a5589bd6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectSubDEdgeDirection · 选择 SubD 同向边

> 模块：SubD辅助 / 编辑工具

[← 返回命令目录](/commands/)

**功能**：选中 SubD 四边形区域中同方向的全部边

**调用**：在 Rhino 命令行输入 `rsSelectSubDEdgeDirection`（命令行交互）

**交互流程**：

1. 预选一条有效 SubD 控制网边再运行命令，或运行后点选起始边。
2. 预选了多条边时再指明起始边。沿四边面扩选，遇到非四边面会停止。

**备注**：仅对四边形拓扑的 SubD 区域生效。
