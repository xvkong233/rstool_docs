# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ShrinkTrimmedSrf：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TrimmedSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ShrinkTrimmedSrf

> 模块：GH组件 / Surface

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：将修剪曲面的底层曲面收缩到修剪边界。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Surface 分组拖入此组件。
2. 布尔或修剪后，把保留的曲面接到 brep。后续用 Shrunk 输出重新取参数或做贴图映射，以利用收缩后的底层曲面。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| brep | brep | Brep列表 |  |  | 修剪曲面 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Shrunk | Shrunk | Brep列表 | 已缩回曲面 |
