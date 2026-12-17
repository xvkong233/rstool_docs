# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ApplyPlanarMapping：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PlanarMapping_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ApplyPlanarMapping

> 模块：GH组件 / TextureMapping

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：为对象应用平面纹理映射。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → TextureMapping 分组拖入此组件。
2. 用 Rec 指定贴图平面及覆盖范围。旋转或缩放矩形可调整纹理方向和覆盖尺寸，再预览 MappedMesh 核对。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | 网格 |  |  | 待赋予贴图的Mesh物件 |
| Rec | Rec | 矩形 |  |  | 贴图用平面矩形 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| MappedMesh | MappedMesh | 网格 | 赋予平面贴图轴后的mesh |
