# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CurveRegion：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CurveRegion_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CurveRegion

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：分析平面曲线并生成封闭区域。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 将形成平面轮廓的相交线网放在同一分支里接到 Curves，再预览 Regions 检查哪些区域已闭合。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Curves | C | 曲线列表 |  |  | 用于创建区域的曲线 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Regions | R | 曲线列表 | 由输入曲线生成的区域 |
