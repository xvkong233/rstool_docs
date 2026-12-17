# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="GetGraphMapperDomain：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/GetGraphMapperDomain_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> GetGraphMapperDomain

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：读取 Graph Mapper 组件的定义域。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 把标准 Graph Mapper 或 Rich Graph Mapper 的输出直接连到 GraphMapperOutput，再用 X0 和 X1 构造横轴区间。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| GraphMapperOutput | Output | 数值 |  |  | 直接连接标准 Graph Mapper 或 RSTool Rich Graph Mapper 的输出。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| X0 | X0 | 数值 | Graph Mapper 定义域起始值 |
| X1 | X1 | 数值 | Graph Mapper 定义域结尾值 |
