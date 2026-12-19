# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDiagramArrow：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3407a98e-495b-5060-bc88-2d02ebc3020c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3407a98e-495b-5060-bc88-2d02ebc3020c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDiagramArrow · 示意箭头

> [rsMenu](./rsMenu) → **出图** → 示意箭头

[← 返回命令目录](/commands/)

**功能**：给流线图画带宽度的箭头。可以沿已有路线生成，也可以边点边画，把主入口、次入口和步行方向分开表达。

**调用**：在 Rhino 命令行输入 `rsDiagramArrow`（打开设置窗口）

## 界面怎么用

图中的终点三角箭头适合标单向路线。遇到双向通道，把位置改成两端。

<ClientShot command file="rsDiagramArrow-zh.png" alt="rsDiagramArrow · 示意箭头" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 设好路径类型、箭头位置和杆宽。
2. 在视口依次拾点，或点「拾取现有曲线」选择一条开放路径。
3. 预览后回车或点「确认」。之后可用 [rsDiagramArrowEdit](./rsDiagramArrowEdit) 改路径。

## 效果示例

![rsDiagramArrow 绘制窗口与 Rhino 视图实时预览](../assets/rsDiagramArrow/image1.png)
*绘制窗口（Eto 非模态 Form）参数面板 + Rhino 视图中实时预览的开放 V 型平滑路径箭头（终点位置 / 宽度 1.000 / 箭头大小 3.00 / 锥状化 ✓）*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 宽度 | Width | double | 1.0 (按文档单位米换算) | 0.001 – 100000 | 窗口 NumericStepper 增量 0.1；默认按模型单位米换算 (unitValue)，记忆上次值 |
| 箭头大小乘数 | ArrowScale | double | 3.0 | 0.01 – 100.0 | 窗口 NumericStepper 增量 0.5 |
| 线型比例 | LineScale | double | 1.0 | 0.01 – 100.0 | 窗口 NumericStepper 增量 0.1；按模型单位缩放 |
| 箭头位置 | Location | list | End (终点) | None/Start/End/Both (无/起点/终点/两端) |  |
| 路径类型 | CurveType | list | Polyline (折线) | Polyline/Smooth (折线/平滑) |  |
| 箭头样式 | ArrowheadStyle | list | Triangle (三角形) | Triangle/OpenV (三角形/开放V型) |  |
| 线型 | LineStyle | list | Continue (实线) | Continue/Dash/DashDot/Center (实线/虚线/点划线/中心线) |  |
| 锥状化 | Taper | toggle | false |  | 仅对平滑路径 (Smooth) 生效 |

**输出**：生成成组的箭杆和箭头。

**备注**：要把同一套样式用到其他箭头上，请用 [rsDiagramArrowMatch](./rsDiagramArrowMatch)。
