# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairMake2D：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/af4c5c1e-7f18-55d3-9069-a620b9b99b59.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/af4c5c1e-7f18-55d3-9069-a620b9b99b59.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairMake2D · 三维楼梯生成二维线稿

> 模块：建筑 / 楼梯与坡道

[← 返回命令目录](/commands/)

**功能**：从三维楼梯生成二维投影线稿，适合立面或轴测出图。

**调用**：在 Rhino 命令行输入 `rsStairMake2D`（命令行交互）

**交互流程**：

1. 先调整视口到目标投影方向。
2. 先退出控制点和子对象选择，选中要读取的完整三维楼梯。
3. 在 Rhino 的 Make2D 设置中核对视图和隐藏线，确认生成线稿。

**备注**：原参数对象会保留。后续改了尺寸或造型，请重新提取以更新图纸。
