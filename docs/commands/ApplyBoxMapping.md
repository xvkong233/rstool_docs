# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ApplyBoxMapping：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/BoxMapping_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ApplyBoxMapping

> 模块：GH组件 / TextureMapping

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：为对象应用盒式纹理映射。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → TextureMapping 分组拖入此组件。
2. 用 Box 定义三个方向的纹理投影范围，使盒体朝向与模型对齐。后续预览或导出要使用带 UV 的 MappedMesh。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | 网格 |  |  | 待赋予贴图的Mesh物件 |
| Box | Box | 盒体 |  |  | 贴图轴用Box |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| MappedMesh | MappedMesh | 网格 | 赋予box贴图轴后的mesh |
