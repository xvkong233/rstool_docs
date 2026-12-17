# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsNurbsFacadeMake2D · NURBS 表皮生成二维线稿

> 模块：铺装表皮

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：从NURBS 表皮生成二维投影线稿，适合立面或轴测出图。

**调用**：在 Rhino 命令行输入 `rsNurbsFacadeMake2D`（命令行交互）

**交互流程**：

1. 先调整视口到目标投影方向。
2. 先退出控制点和子对象选择，选中要读取的完整NURBS 表皮。
3. 在 Rhino 的 Make2D 设置中核对视图和隐藏线，确认生成线稿。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。
