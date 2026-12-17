# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MeshLoft：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MeshLoft_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MeshLoft

> 模块：GH组件 / Mesh

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：通过一组多段线放样生成网格。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Mesh 分组拖入此组件。
2. 把至少两条折线截面按放样顺序接进同一分支。各截面的顶点数和开闭状态应一致，闭合截面要对齐起点。需要首尾截面也相连时开启 Close。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Polylines | Polylines | 曲线列表 |  |  | 用于放样的折线截面 |
| Close | Close | 布尔 | False |  | 将最后一个截面连接到第一个 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Mesh | Mesh | 网格 | 放样生成的网格 |
