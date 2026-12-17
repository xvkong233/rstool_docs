# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ClosestOddEvenNumber：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ClosestOddEvenNumber_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ClosestOddEvenNumber

> 模块：GH组件 / Math

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：查找最接近目标数值的奇数与偶数。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Math 分组拖入此组件。
2. 把数值或滑块接到 x，同时读取 Even 和 Odd。例如 x=3 时，Even 为 2、Odd 为 3。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| x | x | 数值 |  |  | 输入数值，等距时取较小偶数或较大奇数 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Even | Even | 整数 | 最近的偶数 |
| Odd | Odd | 整数 | 最近的奇数 |
