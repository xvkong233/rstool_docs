# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CurveProjectToMesh：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CrvProjectToMesh_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CurveProjectToMesh

> 模块：GH组件 / Mesh

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：沿指定方向将曲线投影到网格。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Mesh 分组拖入此组件。
2. 连接网格和待投影曲线，用 Vector 指定投影方向，例如俯投时使用 −Z。若输出为空，检查曲线沿该方向是否能撞到目标网格。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| mesh | mesh | 网格 |  |  | 待投影网格 |
| Curve | Curve | 曲线列表 |  |  | 投影曲线 |
| Vector | Vector | 向量 |  |  | 曲线投影方向 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| ProjectedCrvs | ProjectedCrvs | 曲线列表 | 投影后曲线 |
