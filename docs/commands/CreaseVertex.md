# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CreaseVertex：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CreaseVertex_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CreaseVertex

> 模块：GH组件 / SubD

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：将指定的 SubD 顶点设置为锐角顶点。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → SubD 分组拖入此组件。
2. 从 SubD 的控制网中取出要变尖的顶点，接到 CreasePt。点坐标须与控制点精确重合。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| SubD | SubD | SubD |  |  | 待修改SubD物件 |
| CreasePt | CreasePt | 点列表 |  |  | 需指定为锐边的点 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| SubD | SubD | SubD | 修改完毕的SubD |
