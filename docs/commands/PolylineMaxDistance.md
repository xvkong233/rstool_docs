# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="PolylineMaxDistance：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PolylineMaxDistance_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> PolylineMaxDistance

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：查找多段线中距离最远的两个顶点并创建连线。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 把真实折线接到 Polyline，从 Line 读取最远的一对顶点连线。例如给矩形轮廓求最长跨度时，可测量输出的对角线。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Polyline | Polyline | 曲线 |  |  | 绘制多边形中距离最远两点所成直线 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Line | Line | 曲线 | 最远直线 |
