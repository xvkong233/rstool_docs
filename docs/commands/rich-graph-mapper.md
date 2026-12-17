# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Rich Graph Mapper：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/RichGraphMapper.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Rich Graph Mapper

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：提供可编辑的增强型数值映射曲线。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 连接 Values 和 Source，在组件右键菜单的 Graph types 中选曲线并拖动控制点。要把映射值换算到指定 Target 区间，打开 Remap。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Values | V | 数值列表 |  |  | 输入数值 |
| Source | S | 区间 | [0, 1] |  | 原始区间 |
| Target | T | 区间 | [0, 1] |  | 目标区间 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Values | V | 数值列表 | 映射后的数值 |
