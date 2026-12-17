# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="PointGroup：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PointsGroup_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> PointGroup

> 模块：GH组件 / Points

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据点之间的距离将点划分为多个组。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Points 分组拖入此组件。
2. 把点列表接到 point，用 distance 控制邻近点的分组范围。可用 index 数据树把分组结果和原列表对应起来。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| point | pt | 点列表 |  |  | 点集 |
| distance | d | 数值 | 10 |  | 范围距离 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| point | pt | 点树 | 分组点集 |
| index | i | 整数树 | 原始编号 |
