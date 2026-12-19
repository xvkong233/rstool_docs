# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSpiralStair：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ffc81f50-6de4-5034-9ea8-aaf47eee6d65.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ffc81f50-6de4-5034-9ea8-aaf47eee6d65.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSpiralStair · 旋转楼梯

> [rsMenu](./rsMenu) → **建筑** → 旋转楼梯

[← 返回命令目录](/commands/)

::: info 2.0 说明

支持二维和三维参数楼梯，并可在属性面板中切换；基础线控制点不适用于旋转楼梯。

[查看 2.0 命令变化与对照](/commands/v2)

:::

**功能**：围绕一个基点生成旋转楼梯或连续坡道。分别设置底部和顶部内半径，可以做上宽下窄的螺旋造型。

![三维旋转楼梯模型](../assets/rsSpiralStair/image1.png)
*旋转楼梯示例。点选基点后，在面板中设置圈数、半径和踏板。 图中为旧版效果示例，新面板见下方。*

**调用**：在 Rhino 命令行输入 `rsSpiralStair`（打开设置窗口）

## 界面怎么用

先在视口点旋转中心的基点，再选楼梯或旋转坡道。上下内圈半径相同，外形就是直筒。上端半径更大时，整条路径会逐渐向外展开。

<ClientShot command file="rsSpiralStair-zh.png" alt="rsSpiralStair · 旋转楼梯" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 输入 rsSpiralStair，拾取旋转楼梯基点，再在弹出的面板设置参数。
2. 选择楼梯或旋转坡道。输入圈数、总高度、上下内圈半径和梯段宽度。楼梯还可设置目标步高。
3. 楼梯可选标准或空踏板。检查底板、扶手和旋转方向，必要时翻转，再点生成。
4. 保留参数对象时，可在属性页继续编辑，或在二维／三维表示间切换。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 圈数 | TurnCount | double | 1 | 0.01–1000 | 控制总旋转圈数。 |
| 层高／期望步高 | FloorRise | group | 4 m / 0.15 m | 层高 ≥ 步高 > 0 | 实际级数按原生成规则确定，不是单独输入踏步数。 |
| 底部／顶部内圈半径 | Bottom / top inner radius | 设置 | 各 1.5 m | 正值 | 内半径随高度过渡，外半径为内半径加梯宽。 |
| 扶手高／底板厚度 | Rail height / slab thickness | 设置 | 1.1 / 0.1 m | 米 | 按面板上的米制尺寸输入。 |
| 类型／翻转 | TypeFlip | group | 标准 / 不翻转 | 标准 / 空踏板；可翻转 | 翻转改变旋转方向。 |
| 生成参数楼梯对象 | GenerateObject | bool | 开启 | 开启 / 关闭（三维） | 开启后可在属性页改参数；关闭输出普通 Brep。 |
| 梯段宽度 | Width | 设置 | 1.5 m | 正值 | 沿整条路径保持同宽。 |
| 形式 | Form | 设置 | 楼梯 | 楼梯、旋转坡道 | 坡道生成连续坡面。 |

**输出**：旋转楼梯或旋转坡道。

**备注**：面板的长度按米输入。

三维默认勾选“生成参数楼梯对象”，整梯作为独立参数对象保存。选中后可在“楼梯参数”属性页继续改尺寸，或在二维／三维间切换；移动、旋转和等比缩放后继续编辑会保留放置位置。取消该选项则输出普通 Brep。

参数对象可使用 `rsStairMake2D` 出二维线、`rsStairDupEdge` 复制边缘；需要交给只识别普通几何的后续命令，可用 `rsStairToGeometry` 转换，Undo 可恢复参数对象。

该命令的新建窗口仍用于三维楼梯，二维表示从参数对象属性页切换；二维由独立平面算法绘制轮廓、踏步、上行箭头与断线。二维属性中的断线高度控制显示到哪一级，多圈不会把每圈轮廓反复叠画。

旋转楼梯暂不提供 `PointsOn` 基础线控制点。

切换已有楼梯的二维／三维表示时，在“楼梯参数”选目标表示，再点“转为二维楼梯”或“转为三维楼梯”。有未提交的尺寸修改时先应用或取消。三维参数楼梯若需要单独选取、随梯更新的扶手，可用 [rsStairRailing](/commands/rsStairRailing)。

需要三维楼梯的二维投影或构件边线时，可直接用 [Make2D](./rsStairMake2D) 或 [DupEdge](./rsStairDupEdge)，保留可编辑的原对象。
