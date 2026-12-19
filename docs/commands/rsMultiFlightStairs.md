# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMultiFlightStairs：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b264f22e-d4e0-5ceb-a932-6b7c156012bf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b264f22e-d4e0-5ceb-a932-6b7c156012bf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMultiFlightStairs · 多跑楼梯（二维／三维）

> [rsMenu](./rsMenu) → **建筑** → 多跑楼梯（二维／三维）

[← 返回命令目录](/commands/)

::: info 2.0 说明

已合并原 rsPolylineStair2D，共用路径，支持二维和三维多跑楼梯。

[查看 2.0 命令变化与对照](/commands/v2)

:::

**功能**：按预设或自绘路径布置直跑、L 形、U 形和多跑楼梯。转弯处可以做平台，也能排扇形踏步。

![沿折线路径布置的三维多跑楼梯](../assets/rsMultiFlightStairs/image1.png)
*三维多跑楼梯效果。转折处可按分段方式明确设置梯段和平台。 图中为旧版效果示例，新面板见下方。*

**调用**：在 Rhino 命令行输入 `rsMultiFlightStairs`（打开设置窗口）

## 界面怎么用

规则的转角楼梯可以直接选 **L 形** 或 **U 形**。遇到弧形中庭，改用 **自绘**，沿中庭边画弧线或拾取已有曲线。图中选的是三维模式。

<ClientShot command file="rsMultiFlightStairs-zh.png" alt="rsMultiFlightStairs · 多跑楼梯（二维／三维）" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选二维或三维，再选布局预设。自绘时可以画折线、圆弧、自由曲线，也可以拾取已有路径。
2. 设路径基准、梯宽和层高，选择固定踏宽或目标步高。自绘时手动指定梯段和平台，或开启自动交替。
3. 完成路径后，检查上楼方向和左右位置。转角选平台或扇形踏步，使用扇形踏步时再设级数。
4. 三维设置梯板和扶手，确认后点“生成”；参数对象可通过属性页继续调整。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | enum | 首次二维；之后记住上次成功模式 | 二维 / 三维 | 切换只影响后续绘制；修改已有对象请使用属性面板。 |
| 路径基准 | PathAlignment | enum | 中心 | 中心 / 左侧 / 右侧 | 侧边定位沿相邻段偏移交点求实际占地。 |
| 梯段宽／层高 | WidthFloor | group | 1.2 m / 3 m | 正值 | 总层高分配到全部上升踏步。 |
| 踏步控制 | StepMode | enum | 固定踏宽0.28 m | 固定踏宽 / 目标步高（默认0.15 m） | 固定踏宽会让末级吸收余量；目标步高按梯段长度分配级数并均分踏宽。 |
| 分段方式 | Segmentation | enum | 手动分段 | 手动分段 / 自动交替 | 自动交替只影响后续新段，不改已有分类；平台段不升高。 |
| 上楼方向／左右翻转 | Directions | group | 反向上楼 / 不翻转 | 沿绘制方向上楼 / 反向上楼；可翻转左右 | 反向上楼保留实际占地。 |
| 三维梯板／扶手 | ThicknessRail | group | 0.15 m / 0.9 m | 梯板有效正值；扶手0关闭 | 三维专属设置。 |
| 生成参数楼梯对象 | GenerateObject | bool | 开启 | 开启 / 关闭（三维） | 开启后可在属性页改参数；关闭输出普通 Brep。 |
| 布局预设 | Layout | 设置 | 自绘 | 自绘、直跑、L 形、U 形、三跑 | 先选布局，再按视口提示定位。 |
| 转角 | Turn | 设置 | 水平平台 | 平台或扇形踏步 | 扇形踏步可指定转角级数。 |

**输出**：参数二维／三维多跑楼梯，或普通三维 Brep。

**备注**：尺寸按当前 Rhino 文档单位显示；下列 mm、m 是等效物理尺寸示例。

三维默认勾选“生成参数楼梯对象”，整梯作为独立参数对象保存。选中后可在“楼梯参数”属性页继续改尺寸，或在二维／三维间切换；移动、旋转和等比缩放后继续编辑会保留放置位置。取消该选项则输出普通 Brep。

参数对象可使用 `rsStairMake2D` 出二维线、`rsStairDupEdge` 复制边缘；需要交给只识别普通几何的后续命令，可用 `rsStairToGeometry` 转换，Undo 可恢复参数对象。

`rsPolylineStair2D` 已合并到该入口，首次默认二维。二维与三维共用布局，不靠三维投影生成平面。

三维参数对象的 `PointsOn` 控制点可修改实际梯段与平台路径。路径自交、折返、占地重叠或短段容不下平台时会拒绝生成。

切换已有楼梯的二维／三维表示时，在“楼梯参数”选目标表示，再点“转为二维楼梯”或“转为三维楼梯”。有未提交的尺寸修改时先应用或取消。三维参数楼梯若需要单独选取、随梯更新的扶手，可用 [rsStairRailing](/commands/rsStairRailing)。

需要三维楼梯的二维投影或构件边线时，可直接用 [Make2D](./rsStairMake2D) 或 [DupEdge](./rsStairDupEdge)，保留可编辑的原对象。
