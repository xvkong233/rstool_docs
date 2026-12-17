# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MeshEdgeSelect：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MeshEdgeSelect_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MeshEdgeSelect

> 模块：GH组件 / Mesh

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据相邻网格面的夹角筛选网格边。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Mesh 分组拖入此组件。
2. 用 AngleLimit 设置度数阈值。调高数值可滤掉更多内部折线，外边界仍保留。可以从 15° 试算并查看 outLine。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | 网格 |  |  | 要选择边的网格 |
| AngleLimit | AngleLimit | 数值 | 15 |  | 单位为度。两侧相邻面的法线夹角大于此值时保留该边，非双面邻接边直接保留。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| outLine | outLine | 直线列表 | 网格边缘线 |
