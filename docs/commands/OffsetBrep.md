# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="OffsetBrep：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/OffsetBrep_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> OffsetBrep

> 模块：GH组件 / Surface

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：偏移 Brep 或多重曲面并生成实体结果。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Surface 分组拖入此组件。
2. 先用单侧偏移检查 distance 的方向。要做总厚 20 个模型单位的双侧结果，可开启 bothside 并输入 distance=10，按需要保留 solid。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| brep | brep | Brep |  |  | 多重曲面 |
| distance | distance | 数值 | 1 |  | 有符号偏移距离，文档单位；双侧模式为半厚度。 |
| solid | solid | 布尔 | True |  | 是否实体 |
| extend | extend | 布尔 | True |  | 是否延伸 |
| bothside | bothside | 布尔 | False |  | 两侧偏移 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| OffsetBrep | OffsetBrep | Brep列表 | 偏移后多重曲面 |
