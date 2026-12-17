# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Preview Materials：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PreviewMaterials_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Preview Materials

> 模块：GH组件 / Display

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在 Grasshopper 预览中显示输入材质。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Display 分组拖入此组件。
2. 连接带 UV 的 Mesh，再选择颜色或 Diffuse 贴图，直接在 Rhino 视口看效果。检查贴图自身颜色时，可以用白色底色和 0 透明度。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Mesh | Mesh | 网格列表 |  |  | 待显示材质用的Mesh物件 |
| Color | Color | 颜色列表 | 可留空 |  | 默认颜色 |
| Transparency | Transparency | 数值列表 |  |  | 透明度 0-1 |
| Diffuse | Diffuse | 文本列表 | 可留空 |  | 漫反射贴图文件 |
| Transparency Map | Transparency Map | 文本列表 | 可留空 |  | 透明通道贴图文件 |
| HDR Map | HDR Map | 文本列表 | 可留空 |  | HDR 贴图文件 |
| Bump Map | Bump Map | 文本列表 | 可留空 |  | 凹凸贴图文件 |
| Shininess | Shininess | 数值列表 | 可留空 |  | 高光强度 0-1 |

该组件没有输出端口。
