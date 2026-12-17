# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Sequential Closest Projection：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SequentialClosestProjection_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Sequential Closest Projection

> 模块：GH组件 / Points

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：将起始点依次投影到曲线列表的最近点，并可按固定间隔沿当前曲线切向移动后继续投影。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Points 分组拖入此组件。
2. 把 Curves 按连锁投影顺序排列。先用 Shift Distance=0 看纯最近点结果，再设置 Shift Interval 和有符号位移，比较 Projected Points 与 Shifted Points。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Start Point | P | 点 |  |  | 起始点；每次投影结果将作为下一条曲线的源点。 |
| Curves | C | 曲线列表 |  |  | 按顺序参与链式最近点投影的曲线列表。 |
| Shift Interval | N | 整数 | 1 |  | 每完成 N 次投影后沿切向移动一次，N 至少为 1。 |
| Shift Distance | D | 数值 | 0.1 m 换算至模型单位 |  | 有符号切向移动距离；正值沿曲线方向，负值反向。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Projected Points | P | 点列表 | 每条输入曲线上求得的最近点，顺序与输入一致。 |
| Parameters | t | 数值列表 | 每个投影点在对应曲线上的参数。 |
| Shifted Points | S | 点列表 | 每次切向移动后送入下一条曲线的源点。 |
