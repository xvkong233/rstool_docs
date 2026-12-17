# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsStairDupEdge · 复制三维楼梯边线

> 模块：建筑 / 楼梯与坡道

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：从三维楼梯的构件几何提取边线，供放样、定位或深化使用。

**调用**：在 Rhino 命令行输入 `rsStairDupEdge`（命令行交互）

**交互流程**：

1. 先退出控制点和子对象选择，选中要读取的完整三维楼梯。
2. 按 DupEdge 提示完成复制。读取的是构件边线，可以在三维视图中检查曲线位置。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。
