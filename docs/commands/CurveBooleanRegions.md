# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CurveBooleanRegions：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CurveBooleanRegion_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CurveBooleanRegions

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据闭合平面曲线创建布尔区域。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 将待计算的闭合曲线一起接到 Curves。Reference Point 定位投影平面的原点，平面方向为世界 XY。开启 Combine 可合并重叠区域。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Curves | C | 曲线列表 |  |  | 用于计算区域的平面闭合曲线 |
| Reference Point | RefPt | 点 |  |  | 投影平面的原点 |
| Combine | Combine | 布尔 |  |  | 开启时合并重叠区域 |
| Tolerance | Tol | 数值 | 0.001 |  | 计算区域时使用的公差 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Regions | R | 曲线列表 | 由输入曲线生成的区域 |
