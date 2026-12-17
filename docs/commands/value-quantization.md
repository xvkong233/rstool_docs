# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Value Quantization：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ValueQuantization_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Value Quantization

> 模块：GH组件 / Math

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：将指定区间内的数值替换为自定义目标列表中的最近值，区间外保持不变。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Math 分组拖入此组件。
2. 先设需要替换的 Replacement Range，再给 Target Values 填上允许值。比如区间 0–1、目标值 0、0.5、1 时，0.43 变成 0.5，1.2 保持原值。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Values | V | 数值列表 |  |  | 待处理数值；替换区间外的数值保持不变。 |
| Replacement Range | R | 区间 | [0, 1] |  | 执行替换的闭区间，支持反向区间。 |
| Target Values | T | 数值列表 | [0, 0.25, 0.5, 0.75, 1] |  | 候选替换值列表；选择最近值，距离相同时采用列表中先出现的值。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Result Values | V | 数值列表 | 处理结果；区间外的数值保持不变。 |
| Matched Values | M | 数值列表 | 区间内数值匹配到的目标值；区间外返回原值。 |
| Target Indices | I | 整数列表 | 目标值在原列表中的零基索引；区间外为 -1。 |
| Deviations | D | 数值列表 | 有符号偏差：结果减原值；区间外为零。 |
| Replaced | X | 布尔列表 | 原值位于替换区间内时为 True。 |
