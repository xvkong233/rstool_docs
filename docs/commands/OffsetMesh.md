# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="OffsetMesh：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/OffsetMesh_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> OffsetMesh

> 模块：GH组件 / Mesh

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：沿顶点法线方向偏移网格。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Mesh 分组拖入此组件。
2. 先检查网格法线方向再设置 OffDis，负值向相反一侧偏移。需要两侧时开启 BothSide，需要连接偏移边界形成厚度时开启 Solid。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | 网格 |  |  | 待偏移网格 |
| OffDis | OffDis | 数值 | 1 |  | 偏移距离 |
| BothSide | BothSide | 布尔 | False |  | 两侧偏移 |
| Solid | Solid | 布尔 | False |  | 创建实体 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| offMesh | offMesh | 网格列表 | 偏移后网格 |
