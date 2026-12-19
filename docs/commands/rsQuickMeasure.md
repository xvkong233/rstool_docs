# <span class="rstool-command-icon rstool-command-icon--heading" title="rsQuickMeasure：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/62dfcaf0-98a3-543f-9286-2427df054f86.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/62dfcaf0-98a3-543f-9286-2427df054f86.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsQuickMeasure · 快速测量

> [rsMenu](./rsMenu) → **出图** → 快速测量

[← 返回命令目录](/commands/)

**功能**：检查坡道的斜长、高差，或一批房间的面积。测量结果留在模型里，方便对照，检查完可以一并清除。

**调用**：在 Rhino 命令行输入 `rsQuickMeasure`（打开设置窗口）

## 界面怎么用

点上半部的测量按钮再回视口取点或选对象。按 Esc 或右键只取消当前测量，面板继续保留。

<ClientShot command file="rsQuickMeasure-zh.png" alt="rsQuickMeasure · 快速测量" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，在面板选择测量项目、输出单位、小数位和方向基准。
2. 点位测量按提示取点；对象测量按提示选择几何，曲线长度也可选子对象边。
3. 检查生成的文字点与辅助线；继续切换项目测量，或用「清除测量标注」清理本工具结果。

## 效果示例

![同一段斜坡，直线距离为 5，水平距离为 4，高差为 3。](../assets/rsQuickMeasure/example.svg)
*同一段斜坡，直线距离为 5，水平距离为 4，高差为 3。*

## 参数

### 测量项目

点位模式适合边画边查尺寸；对象模式直接读取已有几何。体积需要闭合实体，平面面积需要符合该模式的平面几何，圆参数需要能识别为圆的曲线。

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 测量项目 | mode | list | 距离 | 坐标、距离、水平距离、高差、角度、坡度；曲线长度、平面面积、曲面面积、体积、包围盒尺寸、边长、圆参数 | 先选项目再取点或选物体；不适用的几何会提示。 |

### 显示与方向

输出以文字点和辅助线为主，适合快速检查，不等同于自动关联的施工图尺寸标注。

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 输出单位 | unit | list | 跟随文档 | 文档 / mm / cm / m / in / ft | 只改变测量结果的单位，不缩放原模型。 |
| 小数位 | digits | int | 3 | 0–8 | 控制结果显示精度，不改变几何精度。 |
| 方向基准 | basis | list | 世界 XYZ | 世界 XYZ / 当前工作平面 | 影响坐标、水平距离、高差和方向相关结果。 |

**输出**：在一个浮动面板里切换点位和对象测量，把常用尺寸、面积、体积等结果直接标在模型中。

**备注**：清除功能仅删除带有本工具标记的测量文字点和辅助线，不是清空全图标注。大量输出（超过 200 个）会先请求确认。测量后修改原物体，请重新测量，不要把旧数值当成实时更新结果。

测量时留意结果的显示单位，特别是把毫米模型的距离换成米时。
