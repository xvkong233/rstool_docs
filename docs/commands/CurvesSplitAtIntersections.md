# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CurvesSplitAtIntersections：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CurvsSplitAtIntersection_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CurvesSplitAtIntersections

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在曲线相交位置拆分多条曲线。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 把要互相切分的曲线放在同一分支中。要切开在俯视图中相交的线，先确认它们在三维也有交点。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Curves | C | 曲线列表 |  |  | 在三维交点、自交点和重叠段两端分割这些曲线。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Regions | R | 曲线列表 | 按输入顺序输出曲线段，未被切开的曲线也会输出。 |
