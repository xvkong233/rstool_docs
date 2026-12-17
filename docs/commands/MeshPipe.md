# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MeshPipe：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MeshPipe_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MeshPipe

> 模块：GH组件 / Mesh

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：沿曲线生成网格圆管。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Mesh 分组拖入此组件。
2. 连接管道中心曲线，先设 radius，再用 segments 调整截面的多边形边数。弯管沿路径太粗糙时，调低以弧度计的 angleTol。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Curve | Curve | 曲线 |  |  | 生成网格圆管曲线 |
| angleTol | angleTol | 数值 | 0.25 |  | 曲线离散角度公差（弧度，不是度）；默认0.25 rad，圆弧建议约0.1–0.25 rad。过大将使圆环变成粗糙多边形。 |
| radius | radius | 数值 | 1 |  | 圆管半径 |
| segments | segments | 整数 | 8 |  | 网格段数 |
| rotation | rotation | 数值 | 0 |  | 圆管截面旋转角度（弧度） |
| cap | cap | 整数 | 1 |  | 加盖类型 · 0 = 不加盖 · 1 = 平头 · 2 = 圆头 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| meshPipe | meshPipe | 网格 | 生成的网格圆管 |
