# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SubDToBrep：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SubDToBrep_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SubDToBrep

> 模块：GH组件 / SubD

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：将 SubD 对象转换为 NURBS Brep。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → SubD 分组拖入此组件。
2. 将 SubD 接入组件，把转换后的 Brep 接到需要 NURBS 几何的下游组件，例如曲面拆分或边提取。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| SubD | SubD | SubD |  |  | 待转换的细分曲面 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Brep | Brep | Brep | 转换后的曲面或多重曲面 |
