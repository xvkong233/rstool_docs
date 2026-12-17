# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Unroller：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/Unroll_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Unroller

> 模块：GH组件 / Surface

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：展开单曲面或多重曲面，并输出对应的展开几何。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Surface 分组拖入此组件。
2. 把待展开的可展曲面或多重曲面接到 brep。如果要带上一条拼缝或标记曲线，把它接到 crv，再从 UnrolledCrv 获取展开后的线。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| brep | brep | Brep |  |  | 待展开曲面或多重曲面 |
| crv | crv | 曲线 | 可留空 |  | 随同展开的曲线 |
| explode | explode | 布尔 | True |  | 展开时是否炸开 |
| ExplodeSpacing | ExplodeSpacing | 数值 | 1 |  | 炸开间距 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| UnrolledBrep | UnrolledBrep | Brep列表 | 展开后曲面 |
| UnrolledCrv | UnrolledCrv | 曲线列表 | 展开后曲线 |
