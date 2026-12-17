# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="BrepSmoothEdge：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/BrepSmoothEdge_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> BrepSmoothEdge

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：筛选 Brep 中平滑连接的边。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 连接 Brep 后分别预览 SmoothEdge 和 NotSmoothEdge，例如用两种颜色查看圆滑接缝和其余边。平滑判断使用 Rhino 文档的角度公差。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Brep | Brep | Brep |  |  | 待筛选顺滑曲面边缘 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| SmoothEdge | SmoothEdge | 曲线列表 | 顺滑曲面边缘 |
| NotSmoothEdge | NotSmoothEdge | 曲线列表 | 不顺滑曲面边缘 |
