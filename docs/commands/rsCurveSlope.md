# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurveSlope：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ce14bfc9-9210-55b0-acbd-65dd503f2156.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ce14bfc9-9210-55b0-acbd-65dd503f2156.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurveSlope · 曲线坡度

> 模块：几何 / 曲线

[← 返回命令目录](/commands/)

**功能**：沿曲线的水平投影均匀分配高差，保留弯道的平面走向，适合给道路或坡道起坡。

**调用**：在 Rhino 命令行输入 `rsCurveSlope`（打开设置窗口）

**交互流程**：

1. 选一条或多条完整的开放曲线，预览里的 S 和 E 标出起点与终点。
2. 两头标高已定，选「自动读取端点高差」来消除中间起伏。两端等高时，改用「按坡度」或「按总高差」。
3. 核对预览里的平面长度、坡度偏差和控制点数量。需要对照原线时勾选「保留原曲线」，再点「应用」。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 按坡度 | Slope (%) | 百分比 |  |  | 正值升高，负值降低。手动模式可以反向起算。 |
| 按总高差 | Total rise | 长度 |  |  | 从起算端分配指定高差，输入 0 可拍平。 |
| 生成方式 | Fitting | 选项 |  |  | 精度优先可能增加控制点。保留控制点更方便后续编辑，但局部坡度可能有偏差。 |
| 保留原曲线 | Keep original curves | 开关 | 关闭 |  | 关闭时会原位替换，整批可一次撤销。 |

**备注**：例如，弯道沿世界 XY 平面量得 30 米，输入 5% 就会升高 1.5 米。长度沿弯道累计，直接量两端直线距离会算错。
