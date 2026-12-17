# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SplitMeshWithProjectedPolylines：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/SplitMeshWithProjectedPolylines_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SplitMeshWithProjectedPolylines

> 模块：GH组件 / Mesh

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：使用投影到网格上的多段线拆分网格。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Mesh 分组拖入此组件。
2. 把切割线转换为折线再接到 Polylines，连接目标 mesh。分别预览 SplitMesh 各个结果，确认切线确实跨过要切开的网格区域。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| mesh | mesh | 网格 |  |  | 待分割网格 |
| Polylines | Polylines | 曲线列表 |  |  | 分割用多重直线 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| SplitMesh | SplitMesh | 网格列表 | 分割后的网格 |
