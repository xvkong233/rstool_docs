# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Loop Offset Curve On Surface：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LoopOffsetCrvOnSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Loop Offset Curve On Surface

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在曲面上连续偏移曲线，每次拟合并延伸至边界后继续下一轮偏移。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 在目标曲面上准备一条起始曲线，输入 Distance 设置每轮间距，并从较小的 Count 试算。可调 Fit Tolerance 减少曲线控制点，结果到达曲面边界时可能少于设定数量。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Curve | C | 曲线 |  |  | 要偏移的曲线，必须位于目标曲面上。 |
| Surface | S | Brep |  |  | 目标单面曲面。多重曲面仅使用第一个面。 |
| Distance | D | 数值 | 1 m 换算至模型单位 |  | 相邻曲线间距。正负决定偏移方向，首次失败时自动尝试另一侧。 |
| Count | N | 整数 | 10 |  | 最多生成的偏移曲线数。 |
| Fit Tolerance | T | 数值 | 0.001 m 换算至模型单位 |  | 控制拟合精度和控制点数量。设为零或负数可关闭拟合。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Curves | C | 曲线列表 | 依次生成的偏移曲线，条件允许时延伸至曲面边界。 |
