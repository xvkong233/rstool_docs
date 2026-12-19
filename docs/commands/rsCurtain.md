# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurtain：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9e93cb0b-0233-5f2c-a082-f16654cc9fb9.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9e93cb0b-0233-5f2c-a082-f16654cc9fb9.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurtain · 幕墙（二维／三维）

> [rsMenu](./rsMenu) → **建筑** → 幕墙（二维／三维）

[← 返回命令目录](/commands/)

::: info 2.0 说明

统一幕墙窗口支持二维和三维；rsCurtainWall2D 是二维快捷入口，rsCurtainPlus 仍独立保留。

[查看 2.0 命令变化与对照](/commands/v2)

:::

**功能**：沿基线画幕墙。二维用来画平面竖梃和玻璃，三维可以设置外观、分格和玻璃厚度。已有多重曲面时，可用 rsCurtainPlus。

**调用**：在 Rhino 命令行输入 `rsCurtain`（打开设置窗口）

## 界面怎么用

下图是三维幕墙。先定室外侧和总高度，再看立面怎么分格。二维模式只需控制平面上的竖梃和玻璃。

<ClientShot command file="rsCurtain-zh.png" alt="rsCurtain · 幕墙（二维／三维）" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先选二维或三维，再选绘制方式。
2. 二维先定竖梃间距和玻璃位置。三维先定样式、室外侧、高度和底标高，再分开设置沿路径的竖向分格和沿高度的横向分格。
3. 在视口画直线或圆弧，也可以布置控制点后按 Enter。已有水平基线就选“拾取曲线”，源曲线会保留。
4. 要分成另一段时点“另起一段”，完成后点“结束绘制”。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | enum | 首次二维；之后记住上次成功模式 | 二维 / 三维 | 切换只影响后续绘制；修改已有对象请使用属性面板。 |
| 绘制方式 | Drawing method | 选项 | 直线 | 直线 / 圆弧 / 控制点曲线 / 拾取曲线 | 拾取曲线时保留原线。 |
| 二维竖梃间距 | Spacing | double | 1200 mm | 正值 | 控制平面竖梃沿路径的间隔。 |
| 二维竖梃／玻璃夹 | Mullions2D | group | 宽40 / 深200 / 玻璃夹30 mm | 须能容纳当前路径与间距 | 玻璃位置可选外侧、居中或内侧，默认外侧。 |
| 三维高度／底标高 | HeightElevation | group | 3000 mm / 0 | 高度须容纳分格 | 三维按各段基线生成独立幕墙。 |
| 三维分格 | 3D grid | 选项 |  | 固定间距 / 逐段间隔 / 按数量 | 按数量时填内分格线数。要四列玻璃就设三条内部竖线。 |
| 三维截面／外框／玻璃 | Sections3D | group | 横竖挺与外框50×100 mm；玻璃12 mm | 截面须大于容差且能容纳净格 | 分别控制正面宽度或高度与进深。 |
| 幕墙样式 | Curtain wall style | 选项 |  | 明框 / 隐框 / 横明竖隐 / 竖明横隐 / 点支式 | 先选样式，再调相应的框料或点支式夹具。 |

**输出**：参数二维幕墙或独立三维幕墙。

**备注**：尺寸按当前 Rhino 文档单位显示；下列 mm、m 是等效物理尺寸示例。

`rsCurtain` 统一简单二维／三维幕墙，`rsCurtainWall2D` 仍是同一窗口的二维快捷入口。首次默认二维，以后记住成功使用的模式。

二维连续绘制保留为同一个参数幕墙，逐段更新路径；“另起一段”创建新对象。三维每确认一段基线生成一个独立参数幕墙。切换模式保留已完成对象，放弃未完成基线并重新拾起点。

这里按路径绘制简单幕墙；需要在复杂多重曲面上布置幕墙时，使用独立的 `rsCurtainPlus`。

已生成的三维幕墙可用 [rsEditProfile](/commands/rsEditProfile) 改立面轮廓，或用 [rsWallAttach](/commands/rsWallAttach) 把顶端、底端附到楼板或曲面。

## 分格怎么选

- **固定间距** 适合重复的标准开间。先检查末端余量，再调排列方向。
- **逐段间隔** 适合入口较宽、两侧较窄的立面。
- **按数量** 适合只知道要分几列的情况。玻璃净距不足时，可以减少分格线或缩小截面。
