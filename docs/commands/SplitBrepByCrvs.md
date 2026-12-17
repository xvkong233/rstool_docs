# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SplitBrepByCrvs：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SpitBrepByCrvs_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SplitBrepByCrvs

> 模块：GH组件 / Surface

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：使用位于表面上的曲线拆分 Brep。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Surface 分组拖入此组件。
2. 先把切割线贴到目标 Brep 表面，再连入 SplitCrvs。用 SplitBreps 分别检查各片，必要时延长切割线让它跨过边界。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Brep | Brep | Brep |  |  | 待分割的曲面或多重曲面 |
| SplitCrvs | SplitCrvs | 曲线列表 |  |  | 分割用曲线 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| SplitBreps | SplitBreps | Brep列表 | 分割后的曲面或多重曲面 |
