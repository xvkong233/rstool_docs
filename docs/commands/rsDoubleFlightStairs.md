# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDoubleFlightStairs：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/63bb5137-e912-541e-a874-2ad435f4f59b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/63bb5137-e912-541e-a874-2ad435f4f59b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDoubleFlightStairs · 双跑楼梯（二维／三维）

> [rsMenu](./rsMenu) → **建筑** → 双跑楼梯（二维／三维）

[← 返回命令目录](/commands/)

::: info 2.0 说明

已合并原 rsStair2D，可在同一面板中绘制二维或三维双跑楼梯。

[查看 2.0 命令变化与对照](/commands/v2)

:::

**功能**：统一生成双跑平面楼梯或三维楼梯。设置层高、期望步高、步深、梯宽和平台，预览会显示实际级数与步高。

![含平台和扶手的三维双跑楼梯](../assets/rsDoubleFlightStairs/image1.png)
*双跑楼梯的三维效果。2.0 可先预览，再在同一窗口生成二维或三维楼梯。 图中为旧版效果示例，新面板见下方。*

**调用**：在 Rhino 命令行输入 `rsDoubleFlightStairs`（打开设置窗口）

## 界面怎么用

适合两跑之间有一个休息平台的折返楼梯。想放进现有楼梯间，先核对两跑梯宽加梯井净宽，再看平台够不够深。

<ClientShot command file="rsDoubleFlightStairs-zh.png" alt="rsDoubleFlightStairs · 双跑楼梯（二维／三维）" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 输入 rsDoubleFlightStairs，在同一窗口选择二维绘图或三维建模。
2. 拾取基点和方向点；切换模式时可保留该定位。
3. 设置层高、踏步和平台，查看实际级数与步高；三维另设底厚与扶手。
4. 预览确认后点击“生成”。生成参数对象后可在属性面板继续调整。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | enum | 首次二维；之后记住上次成功模式 | 二维 / 三维 | 切换只影响后续绘制；修改已有对象请使用属性面板。 |
| 层高／期望步高 | FloorRise | group | 3 m / 0.15 m | 层高与步高为正 | 总级数按层高与步高求整并调整为偶数，两跑均分，实际步高重新均分。 |
| 步深／梯段宽 | TreadWidth | group | 0.28 m / 1.2 m | 正值且大于几何容差 | 共同确定梯段平面长度和通行宽度。 |
| 平台深／梯井宽 | LandingGap | group | 1.2 m / 0.1 m | 平台为正；梯井可为0 | 不必另外指定跑数，固定为双跑。 |
| 三维底厚／扶手高 | ThicknessRail | group | 0.2 m / 0.9 m | 底厚需大于容差；扶手0关闭 | 三维专属参数，切换二维时保留输入。 |
| 生成参数楼梯对象 | GenerateObject | bool | 开启 | 开启 / 关闭（三维） | 开启后可在属性页改参数；关闭输出普通 Brep。 |

**输出**：参数二维楼梯、参数三维楼梯或普通 Brep 楼梯。

**备注**：尺寸按当前 Rhino 文档单位显示；下列 mm、m 是等效物理尺寸示例。

三维默认勾选“生成参数楼梯对象”，整梯作为独立参数对象保存。选中后可在“楼梯参数”属性页继续改尺寸，或在二维／三维间切换；移动、旋转和等比缩放后继续编辑会保留放置位置。取消该选项则输出普通 Brep。

参数对象可使用 `rsStairMake2D` 出二维线、`rsStairDupEdge` 复制边缘；需要交给只识别普通几何的后续命令，可用 `rsStairToGeometry` 转换，Undo 可恢复参数对象。

`rsStair2D` 已合并到该入口；首次默认二维，以后记住成功模式。二维用独立平面算法，不是把三维楼梯投影下来。

三维双跑参数对象支持 `PointsOn`：两个基础线控制点用于改基点与朝向，梯长仍由踏步和平台尺寸决定。

切换已有楼梯的二维／三维表示时，在“楼梯参数”选目标表示，再点“转为二维楼梯”或“转为三维楼梯”。有未提交的尺寸修改时先应用或取消。三维参数楼梯若需要单独选取、随梯更新的扶手，可用 [rsStairRailing](/commands/rsStairRailing)。

需要三维楼梯的二维投影或构件边线时，可直接用 [Make2D](./rsStairMake2D) 或 [DupEdge](./rsStairDupEdge)，保留可编辑的原对象。
