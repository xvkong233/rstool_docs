# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ExtendSrf：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ExtendSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ExtendSrf

> 模块：GH组件 / Surface

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：沿指定方向延伸曲面。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Surface 分组拖入此组件。
2. 先确定要加长的是曲面的 U 还是 V 方向，将 ExtendDirection 设为 0 或 1。只延伸一头时，把另一头的 Start 或 End 保持为 0。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Srf | Srf | 曲面 |  |  | 待延伸曲面 |
| ExtendDirection | ExtendDirection | 整数 | 0 |  | 曲面延伸方向 · 0 = U 方向 · 1 = V 方向 |
| Start | Start | 数值 | 0 |  | 起始位置延伸长度 |
| End | End | 数值 | 0 |  | 终点位置延伸长度 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| ExtendedSrf | ExtendedSrf | 曲面 | 延伸后曲面 |
