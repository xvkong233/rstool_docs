# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCleanUpOverlappingCurves：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/37cf7b52-52f5-5158-b0c6-39d2369295ce.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/37cf7b52-52f5-5158-b0c6-39d2369295ce.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCleanUpOverlappingCurves · 清理重叠曲线

> 模块：几何 / 曲线

[← 返回命令目录](/commands/)

**功能**：检查所选线稿的重叠部分，预览删线和重建结果后再清理。

**调用**：在 Rhino 命令行输入 `rsCleanUpOverlappingCurves`（命令行交互）

**交互流程**：

1. 优先使用预选曲线。没有预选时，拾取曲线或明确选择全部可编辑曲线。
2. 橙色表示待删除的整条原线，蓝色表示新生成的曲线。放大端点，检查重合处和统计数量。
3. Enter 确认，Esc 放弃。

**备注**：先拿一小块线稿试一下，确认清理范围再处理整张图。
