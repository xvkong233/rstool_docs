# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHeightDot：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7393f54a-7635-5a9b-916f-9c5312992d74.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7393f54a-7635-5a9b-916f-9c5312992d74.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHeightDot · 高程点

> [rsMenu](./rsMenu) → **出图** → 高程点

[← 返回命令目录](/commands/)

**功能**：连续点取楼层、台阶或场地上的位置，标出高度或完整坐标。设好参考平面，还能直接读出相对首层的高差。

**调用**：在 Rhino 命令行输入 `rsHeightDot`（打开设置窗口）

## 界面怎么用

先看状态行，确认现在用的是世界坐标还是参考平面。

<ClientShot command file="rsHeightDot-zh.png" alt="rsHeightDot · 高程点" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择高度或 XYZ，设置显示单位与精度。
2. 要以首层为零，设置工作平面并勾选「使用参考平面」。
3. 连续拾点，右键、空格或回车结束。Esc 取消拾点，已放的文字点保留。

## 效果示例

![示例以 3 米处的水平面为零。原来标高 1.50 米的点现在读作 −1.50 米。](../assets/rsHeightDot/example.svg)
*示例以 3 米处的水平面为零。原来标高 1.50 米的点现在读作 −1.50 米。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 标注模式 | Mode | list | Height (标注高度) | Height/Coordinates (标注高度/标注XYZ坐标) | HeightDotMode 枚举 |
| 单位 | Unit | list | 文档模型单位 | Millimeters/Centimeters/Meters/Feet/Inches | 默认取 doc.ModelUnitSystem 归一化；可选 mm/cm/m/ft/in |
| 小数位数 | Digits | integer | 3 | 0 – 8 | NumericStepper 整数，增量 1 |
| 使用工作平面 | UseReferencePlane | toggle | false |  | 通过“设置工作平面”按钮用 3 点矩形定义；决定坐标/高度基于世界坐标或工作平面 |

**输出**：标注文本点 (TextDot)：高度值或 XYZ 坐标

**备注**：支持中英文；工作平面下标注局部坐标/有符号高度；参数记忆上次设置；标注过程随时可关闭
