# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Loop History：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LoopHistory_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Loop History · 循环历史

> 模块：GH组件 / Loop

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：从 Loop End 的历史记录中读取初始数据、任意一轮的指定数据流，或输出整棵历史数据树。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Loop 分组拖入此组件。
2. 在 Loop Start 中将 Record History 设为 True，运行循环。
3. 把 Loop End 的 Loop History 输出接入同名输入。用 Iteration 选轮次，用 Stream 选数据流。
4. 查看 Data 的数据树，或从 All Data 同时取得全部轮次与数据流。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Loop History | H | 循环历史 |  |  | 供 Loop History 组件读取的历史记录。 |
| Iteration | I | 整数 | -1 | −1 或有效历史序号 | 历史序号：0 为初始数据，1 为第一轮结果，-1 为最后结果。 |
| Stream | S | 整数 | 0 | 从 0 开始 | 从 0 开始的数据流序号。 |

Iteration=0 读取初始数据，1 读取第一轮结果，−1 读取最近记录。历史最多记录 100 万个数据项，达到上限后循环可以继续计算。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Data | D | 通用数据树 | 选定轮次和数据流的完整数据树。 |
| Available Iterations | I | 整数 | 可用历史项数量，包含第 0 项初始数据。 |
| Available Streams | S | 整数 | 每轮包含的数据流数量。 |
| All Data | A | 通用数据树 | 输出初始数据及全部轮次结果，路径格式为 {历史序号; 数据流序号; 原始路径...}，其中历史序号 0 为初始数据。 |
