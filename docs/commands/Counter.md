# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Counter：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/Count_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Counter

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在 Grasshopper 求解或动画过程中生成计数值。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 让上游动画逐帧触发 Grasshopper 求解，并将 On 设为 True。Num 从 0 开始，每次求解加一，关掉 On 会复位到 −1。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| On | On | 布尔 | False |  | 启动计数器 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Num | Num | 整数 | 计数器数字 |
