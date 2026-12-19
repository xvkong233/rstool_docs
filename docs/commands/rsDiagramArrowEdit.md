# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDiagramArrowEdit：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7fd110c3-9ad9-585c-8b92-b1a38e812f01.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7fd110c3-9ad9-585c-8b92-b1a38e812f01.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDiagramArrowEdit · 编辑示意箭头

> [rsMenu](./rsMenu) → **出图** → 编辑示意箭头

[← 返回命令目录](/commands/)

**功能**：门厅位置变了，可以把原箭头的转折点挪到新入口，再调整线型、粗细和箭头方向。

**调用**：在 Rhino 命令行输入 `rsDiagramArrowEdit`（打开设置窗口）

## 界面怎么用

先选由 rsDiagramArrow 创建的箭头。面板会带入原来的设置，视口里的橙线是可编辑的路径。

<ClientShot command file="rsDiagramArrowEdit-zh.png" alt="rsDiagramArrowEdit · 编辑示意箭头" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一支示意箭头，调整样式。
2. 要改路线，先点橙色路径上的控制点，再点它的新位置。
3. 确认或回车替换旧箭头。按 Esc 或取消放弃本轮修改。

## 效果示例

![图示为一条折线路径与沿它生成的终点箭头。](../assets/rsDiagramArrowEdit/../rsDiagramArrow/example.svg)
*图示为一条折线路径与沿它生成的终点箭头。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 宽度 | Width | double | 取自所选对象 UserString (默认 1.0) | 0.001 – 100000 | 窗口 NumericStepper 增量 0.1 |
| 箭头大小乘数 | ArrowScale | double | 取自所选对象 UserString (默认 3.0) | 0.01 – 100.0 | 窗口 NumericStepper 增量 0.5 |
| 线型比例 | LineScale | double | 取自所选对象 UserString (默认 1.0) | 0.01 – 100.0 | 窗口 NumericStepper 增量 0.1 |
| 箭头位置 | Location | list | 取自所选对象 UserString (默认 End) | None/Start/End/Both (无/起点/终点/两端) |  |
| 路径类型 | CurveType | list | 取自所选对象 UserString (默认 Polyline) | Polyline/Smooth (折线/平滑) |  |
| 箭头样式 | ArrowheadStyle | list | 取自所选对象 UserString (默认 Triangle) | Triangle/OpenV (三角形/开放V型) |  |
| 线型 | LineStyle | list | 取自所选对象 UserString (默认 Continue) | Continue/Dash/DashDot/Center (实线/虚线/点划线/中心线) |  |
| 锥状化 | Taper | toggle | 取自所选对象 UserString (默认 false) |  | 仅对平滑路径 (Smooth) 生效 |

**输出**：沿修改后的路径重建箭头。

**备注**：保留原箭头的图层和颜色。
