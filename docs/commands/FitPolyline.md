# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="FitPolyline：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FitPolyline_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> FitPolyline

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：将多段线中近似平滑的部分拟合为曲线。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 在 polyline 接入由直线段组成的折线。调高 anglelimit 会让转角较大的相邻段也参与拟合，调低可保留更多原有转折。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| polyline | pl | 曲线 |  |  | 多重直线 |
| anglelimit | a | 数值 |  |  | 角度限定值 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Curve | crv | 曲线 | 多重曲线 |
