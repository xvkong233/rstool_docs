# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurtainWall2D：与 rsCurtain 共用菜单图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9e93cb0b-0233-5f2c-a082-f16654cc9fb9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9e93cb0b-0233-5f2c-a082-f16654cc9fb9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurtainWall2D · 二维幕墙快捷入口

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

::: info 2.0 说明

此快捷入口仍保留，以二维模式打开统一幕墙面板，也可在面板中切换三维。

[查看 2.0 命令变化与对照](/commands/v2)

:::

> 在 Rhino 输入 `rsCurtainWall2D`。此入口与 [rsCurtain](./rsCurtain) 共用图标。

**功能**：在平面上沿路径画一排竖梃和玻璃，用来检查幕墙分格和玻璃位置。

**调用**：在 Rhino 命令行输入 `rsCurtainWall2D`（打开设置窗口）

## 界面怎么用

这里直接进入 [rsCurtain](./rsCurtain) 的二维模式。需要三维实体时，先切换顶部的绘制用途。

<ClientShot command file="rsCurtainWall2D-zh.png" alt="rsCurtainWall2D · 二维幕墙快捷入口" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 从二维绘制开始，选择绘制方式。
2. 二维先定竖梃间距和玻璃位置。三维先定样式、室外侧、高度和底标高，再分开设置沿路径的竖向分格和沿高度的横向分格。
3. 在视口画直线或圆弧，也可以布置控制点后按 Enter。已有水平基线就选“拾取曲线”，源曲线会保留。
4. 要分成另一段时点“另起一段”，完成后点“结束绘制”。

## 效果示例

![rsCurtainWall2D · 2D 幕墙延伸预览：Rhino 视口一段已生成的 L 形幕墙（黑色线段 + 朝外短斜线竖梃），右上角第二段正在用橙色橡皮线预览延伸，长度标签 7.0066 m 与十字光标同显](../assets/rsCurtainWall2D/image1.png)
*rsCurtainWall2D 沿中心线延伸幕墙时，Rhino 视口在前一段已生成的幕墙（黑色墙线 + 等间距朝外短斜线竖梃）基础上，下一段用橙色橡皮线实时预览并附带长度标签（图中右上角 7.0066 m），便于按设计分段控制幕墙长度与折角*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | 选项 | 二维 | 二维 / 三维 | 此入口从二维开始。 |
| 绘制方式 | Drawing method | 选项 | 直线 | 直线 / 圆弧 / 控制点曲线 / 拾取曲线 | 拾取曲线时保留原线。 |
| 二维竖梃间距 | Spacing | double | 1200 mm | 正值 | 控制平面竖梃沿路径的间隔。 |
| 二维竖梃／玻璃夹 | Mullions2D | group | 宽40 / 深200 / 玻璃夹30 mm | 须能容纳当前路径与间距 | 玻璃位置可选外侧、居中或内侧，默认外侧。 |
| 三维高度／底标高 | HeightElevation | group | 3000 mm / 0 | 高度须容纳分格 | 三维按各段基线生成独立幕墙。 |
| 三维分格 | 3D grid | 选项 |  | 固定间距 / 逐段间隔 / 按数量 | 按数量时填内分格线数。要四列玻璃就设三条内部竖线。 |
| 三维截面／外框／玻璃 | Sections3D | group | 横竖挺与外框50×100 mm；玻璃12 mm | 截面须大于容差且能容纳净格 | 分别控制正面宽度或高度与进深。 |
| 幕墙样式 | Curtain wall style | 选项 |  | 明框 / 隐框 / 横明竖隐 / 竖明横隐 / 点支式 | 先选样式，再调相应的框料或点支式夹具。 |

**输出**：参数二维幕墙。

**备注**：尺寸跟随文档单位。连续绘制的二维幕墙保留为一个参数对象。切换模式后，已完成的部分会保留，需要重新指定起点。复杂曲面幕墙请用 [rsCurtainPlus](./rsCurtainPlus)。
