# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MeshExplode：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ExplodeMesh_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MeshExplode

> 模块：GH组件 / Mesh

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据角度公差将网格拆分成独立部分。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Mesh 分组拖入此组件。
2. 连接待拆分网格，按弧度设置 AngleTolerance，例如 0.35 弧度约为 20°。把 exploded 各网格分别预览，检查切开的面组。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| mesh | mesh | 网格 |  |  | 待炸开网格 |
| AngleTolerance | AngleTolerance | 数值 |  |  | 角度公差（弧度） |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| exploded | exploded | 网格列表 | 炸开后网格 |
