# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SurfaceMapping：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SurfaceMapping_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SurfaceMapping

> 模块：GH组件 / TextureMapping

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：为对象应用曲面纹理映射。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → TextureMapping 分组拖入此组件。
2. 连接形状贴近网格的参考曲面，让网格顶点的最近点对应曲面 UV。先用 U Scale=1、V Scale=1 查看一次完整贴图，再调节两方向的缩放。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | 网格 |  |  | 待赋予贴图的Mesh物件 |
| Surface | Surface | 曲面 |  |  | 贴图轴用曲面 |
| U Scale | U Scale | 数值 | 1 |  | U 方向缩放倍数 |
| V Scale | V Scale | 数值 | 1 |  | V 方向缩放倍数 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| MappedMesh | MappedMesh | 网格 | 赋予曲面贴图轴后的mesh |
