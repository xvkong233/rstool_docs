# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MaterialPlus：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MaterialPlus_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MaterialPlus

> 模块：GH组件 / Display

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：创建包含基础颜色与贴图设置的 Rhino 材质。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Display 分组拖入此组件。
2. 先接基础颜色或 DiffuseTex，把 Material 与几何接到 Grasshopper 的 Custom Preview。添加 BumpTex 后，在支持高级 GPU 照明的显示模式中核对效果。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| DiffuseColour | DC | 颜色 | 白色 |  | 漫反射颜色 |
| DiffuseTex | DT | 文本 | 可留空 |  | 漫反射贴图 |
| AmbientColour | AC | 颜色 | 黑色 |  | 环境光颜色 |
| EmissionColour | EC | 颜色 | 黑色 |  | 发光颜色 |
| Reflection | Rf | 数值 | 0 |  | 反射度 |
| Smoothness | Sm | 数值 | 0 |  | 光滑度 |
| Transparency | Tr | 数值 | 0 |  | 透明度 |
| TransparencyTex | TT | 文本 | 可留空 |  | 透明通道贴图 |
| BumpTex | BT | 文本 | 可留空 |  | 凹凸贴图，请确保显示模式中开启了使用高级GPU照明选项 |
| FresnelReflections | FF | 布尔 | False |  | 菲涅尔反射是否开启 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Material | Ma | 通用数据 | 材质 |
