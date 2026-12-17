# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="DivideCrvByDistanceList：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/DivideCrvByDistanceList_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> DivideCrvByDistanceList

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：按照给定的距离列表依次获取曲线上的分点。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 先确认 Curve 的起点和方向，再接上按顺序排列的 DistanceList。每项是相邻分点间的直线距离，例如输入 2、3 依次寻找相距 2 和 3 的下一点。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Curve | Curve | 曲线 |  |  | 输入曲线 |
| DistanceList | DistanceList | 数值列表 |  |  | 距离列表 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Points | Points | 点列表 | 生成的点 |
