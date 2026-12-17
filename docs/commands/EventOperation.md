# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="EventOperation：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/EventOperation_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> EventOperation

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：按各事件的起始时间切换当前事件，可显式提供时间区间，也可以沿用旧定义中 Graph Mapper 的区间。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 将事件值接到 events，为每个值提供一个对应的 Intervals 区间，并接入 time。按区间起点排序，时间到下一个起点时切换事件。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| events | events | 数值列表 |  |  | 事件数值列表。配对输入区间，或分别连接 Graph Mapper 经 Remap Numbers 的输出。 |
| time | time | 数值 |  |  | 时间 |
| Intervals | Intervals | 区间列表 | 可留空 |  | 与事件值一一对应，按区间起点切换。 |

旧定义留空 Intervals 时，每个事件须单独接自一个 Remap Numbers，其数值源须为 Graph Mapper。组件从对应 Graph Mapper 读取起始时间。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| OutValue | OutValue | 数值 | 输出值 |
