# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Component Labels：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ComponentLabels_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Component Labels

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在 Grasshopper 组件旁显示浮动名称标签，并支持例外配置。

![Component Labels 实际显示效果：在 CanvasTransparent 透明化后的 Grasshopper 画布上，每个运算器上方都浮着一行描述该运算器用途的灰色英文/中文标签——从左到右、自上而下可以看到 Define 5 points / Range / Interpolate points / Display coloured points / Define 3 colours / Colour Swatch / Colour / Interpolate colours，这些标签分两行排布，刚好覆盖运算器的描述文字其位置可在 hover 菜单或 Grasshopper 内 Display → Draw Icons 调整](../assets/ComponentLabels/image1.png)
*Component Labels 开启后：画布上每个运算器顶部出现一行灰色注释用于说明其作用*

**使用步骤**：

1. 从 RSTool → Util 放入 Component Labels。默认启用，双击组件可切换显示。
2. 想跳过某类组件时，把组件名称列表接到 Exceptions (E)。
3. 右键打开菜单。Use Default Exceptions 可跳过 Panel、Scribble、Sketch、Button 和 Boolean Toggle 等常用控件。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Exceptions | E | 文本列表 | 可留空 |  | 要排除的组件名称列表 |

标签直接显示在画布上。要在停用时一并清掉标签，请勾选右键菜单的 Clear Labels when Inactive。
