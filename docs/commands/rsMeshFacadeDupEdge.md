# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsMeshFacadeDupEdge · 复制网格表皮边线

> 模块：铺装表皮

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：提取网格表皮的全部拓扑边，包含内部边，每条网格边生成一条直线。

**调用**：在 Rhino 命令行输入 `rsMeshFacadeDupEdge`（命令行交互）

**交互流程**：

1. 先退出控制点和子对象选择，选中要读取的完整网格表皮。
2. 只需要外围开口时用 [DupBorder](./rsMeshFacadeDupBorder)，可减少内部线段。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。
