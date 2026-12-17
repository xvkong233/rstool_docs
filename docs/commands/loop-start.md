# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Loop Start：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LoopStart_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Loop Start · 循环开始

> 模块：GH组件 / Loop

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：把上一轮的结果传回 Grasshopper 循环体，直到达到指定轮数、主动停止或超时。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Loop 分组拖入此组件。
2. 把起始几何或数据接到 Data 0，设定 Iterations 和 Max Time。
3. 将 Loop Link 直连 Loop End 的 Loop Link。将 Data 0 输出接到循环体，再把循环体算出的新数据接入 Loop End 的 Data 0。
4. 将 Run 设为 True 开始计算。需要边算边看时打开 Output Each Iteration，并用 Step Delay 调节更新间隔。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Run | R | 布尔 | False |  | 运行循环，默认关闭以避免意外重复副作用。 |
| Iterations | N | 整数 | 10 | 0–100000 | 循环体执行次数，范围 0–100000。 |
| Max Time | T | 整数 | 10000 | 1–600000 ms | 最大运行时间（毫秒），默认 10000。 |
| Record History | H | 布尔 | False |  | 记录初始数据及每轮结果；大型数据可能占用较多内存。 |
| Output Each Iteration | Each | 布尔 | False |  | 逐轮更新输出；关闭时使用快速模式，循环结束后一次输出。 |
| Step Delay | Delay | 整数 | 50 | 1–10000 ms | 逐轮输出的间隔（毫秒），范围 1–10000；快速模式忽略。 |
| Data 0 | D0 | 通用数据树 | 可留空 |  | 第 0 个循环反馈数据流。 |

需要传递多个数据流时，放大画布点击 Loop Start 端口旁的加号添加 Data 1、Data 2 等。直连的 [Loop End](./loop-end) 会同步端口数量。记录历史后可用 [Loop History](./loop-history) 查看。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Loop Link | L | 循环链接 | 连接 Loop Start 与 Loop End。 |
| Iteration | I | 整数 | 当前从 0 开始的循环序号；未运行时为 -1。 |
| Data 0 | D0 | 通用数据树 | 第 0 个循环反馈数据流。 |
