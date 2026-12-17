# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Loop End：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LoopEnd_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Loop End · 循环结束

> 模块：GH组件 / Loop

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：接收当前轮结果，把它传回循环起点，并在循环结束后输出最终数据及运行状态。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Loop 分组拖入此组件。
2. 将 Loop Start 的 Loop Link 直连过来，并将循环体生成的本轮结果接到相应的 Data 输入。
3. 如需按条件结束，将循环体算出的布尔条件接到 Stop。当前这轮结果会保留。
4. 将下游组件接到 Data 输出。核对 Iterations Run 与 Duration，需要查看任意一轮时将 Loop History 输出接到同名组件。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Loop Link | L | 循环链接 |  |  | 连接 Loop Start 与 Loop End。 |
| Stop | S | 布尔 | False |  | 为 True 时保留当前轮结果并提前结束。 |
| Data 0 | D0 | 通用数据树 | 可留空 |  | 第 0 个当前循环结果。 |

通过 Stop 正常提前结束时，Completed 和 Stopped 都可以为 True。只有 [Loop Start](./loop-start) 开启 Record History 才会记录逐轮数据。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Completed | C | 布尔 | 循环正常到达次数或 Stop 条件。 |
| Stopped | S | 布尔 | 循环因 Stop、超时或取消而提前结束。 |
| Iterations Run | N | 整数 | 实际完成的循环体次数。 |
| Duration | T | 数值 | 循环运行时间（毫秒）。 |
| Loop History | H | 循环历史 | 供 Loop History 组件读取的历史记录。 |
| Data 0 | D0 | 通用数据树 | 第 0 个最终循环结果。 |
