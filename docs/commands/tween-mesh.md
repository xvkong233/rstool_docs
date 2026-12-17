# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Tween Mesh：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TweenMesh_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Tween Mesh

> 模块：GH组件 / Mesh

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在拓扑兼容的两张网格之间插值对应顶点，生成过渡网格。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Mesh 分组拖入此组件。
2. 复制 Mesh A 并移动副本的顶点，再把副本接到 Mesh B，以保留顶点顺序与面连接。t=0.5 生成居中的一版，可用 Lines 检查对应关系。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Mesh A | A | 网格 |  |  | 起始网格，对应 t = 0，并决定输出拓扑。 |
| Mesh B | B | 网格 |  |  | 结束网格，对应 t = 1。顶点索引和面连接关系须与网格 A 一致。 |
| t | T | 数值 | 0.5 |  | 插值位置。0 为网格 A，1 为网格 B，超出区间时外推。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Tween Mesh | M | 网格 | 按对应顶点插值并保留网格 A 拓扑的网格。 |
| Lines | L | 直线列表 | 连接两个网格对应顶点的直线。 |
| Points | P | 点列表 | 按顶点索引排列的插值点。 |
