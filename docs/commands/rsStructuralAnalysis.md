# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStructuralAnalysis：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0e7bdf3c-576c-58dc-bd2c-ab16050966c6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0e7bdf3c-576c-58dc-bd2c-ab16050966c6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStructuralAnalysis · 结构力学分析

> [rsMenu](./rsMenu) → **分析** → 结构力学分析

[← 返回命令目录](/commands/)

**功能**：把直线和折线组成的杆系放到支座上，施加节点力，看哪个位置变形大、哪些杆件受拉或受压。

**调用**：在 Rhino 命令行输入 `rsStructuralAnalysis`（打开设置窗口）

## 界面怎么用

示例面板中的 Fz 为负值，表示向下施力。先确认单位，再添加荷载。

<ClientShot command file="rsStructuralAnalysis-zh.png" alt="rsStructuralAnalysis · 结构力学分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择直线或折线杆件，再用点对象或直接点取的方式指定支座节点。
2. 输入材料刚度、截面面积和节点力分量，点「添加荷载」选节点。
3. 运行分析，切换变形、轴力和支座反力，核对后再生成结果。

## 效果示例

![读图示意。顶点受向下荷载，橙线夸张表示变形方向，不能据图量取挠度。](../assets/rsStructuralAnalysis/example.svg)
*读图示意。顶点受向下荷载，橙线夸张表示变形方向，不能据图量取挠度。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 弹性模量 | ElasticModulus | double | 200 | 1 – 1000 (GPa)，增量 1，1 位小数 | 材料刚度 |
| 截面面积 | Area | double | 1000 | 1 – 1000000 (mm²)，增量 50，0 位小数 | 杆件截面面积 |
| X 方向力 | Fx | double | 0 | -1000000 – 1000000 (kN)，2 位小数 | 节点荷载 X 分量 |
| Y 方向力 | Fy | double | 0 | -1000000 – 1000000 (kN)，2 位小数 | 节点荷载 Y 分量 |
| Z 方向力 | Fz | double | -10 | -1000000 – 1000000 (kN)，2 位小数 | 节点荷载 Z 分量（默认向下 -10） |
| 变形放大系数 | DeformationScale | double | 50 | 1 – 100000，增量 10，0 位小数 | 结果变形显示放大倍数 |
| 结果显示模式 | ResultMode | list | Original | Original / DeformedShape / Deformation+AxialForce / AxialForce / Reaction | 原始形状 / 变形形状 / 变形+轴力 / 仅轴力 / 支座反力 |
| 色带方案 | ColorScheme | list |  | StructuralColorSchemes | 由 StructuralColorSchemes 提供的配色方案列表 |

**输出**：结构分析结果（变形形状 / 轴力 / 支座反力）网格与曲线，可 Bake 到文档

**备注**：采用线弹性小变形梁模型；结果以放大后的几何与顶点色呈现。

可点“停止”取消本次求解，已有输入仍可继续使用。若源杆件在分析后发生变化，请重新分析，再把新结果写入 Rhino。
