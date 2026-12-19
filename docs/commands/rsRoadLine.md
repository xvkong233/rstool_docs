# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRoadLine：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8729982c-0d86-54ef-90ff-f629d3a9c477.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8729982c-0d86-54ef-90ff-f629d3a9c477.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRoadLine · 道路线

> [rsMenu](./rsMenu) → **场地与地形** → 道路线

[← 返回命令目录](/commands/)

**功能**：沿道路两侧的边线布置车道线、箭头和人行横道，也可以在路中间留出花池、在两侧加自行车道。

**调用**：在 Rhino 命令行输入 `rsRoadLine`（打开设置窗口）

## 界面怎么用

在「道路与标线」里选画什么，在「尺寸参数」里调线宽和间距。下方列表里一组代表一段路，配错时只需移除这一组。

<ClientShot command file="rsRoadLine-zh.png" alt="rsRoadLine · 道路线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 准备两条开放的道路边线，也可以用 [rsRoadGenerator](./rsRoadGenerator) 的输出。先点第一段的两侧，再点第二段的两侧，按 Enter 完成。每条边线只选一次。
2. 选道路模式、驾驶位置和输出类型，按单条车道的宽度设置车道宽。检查预览里的车道数和箭头方向。
3. 切到尺寸页调虚实线和减速段，刷新预览，确认道路两端的标线没有挤到一起后生成。

## 效果示例

![道路线模式下的车道线、箭头和人行横道。](../assets/rsRoadLine/image1.png)
*道路线模式下的车道线、箭头和人行横道。*

![中央花池取代中心线。](../assets/rsRoadLine/image2.png)
*中央花池取代中心线。*

![多组道路边线分别生成花池和自行车道标识。](../assets/rsRoadLine/image3.png)
*多组道路边线分别生成花池和自行车道标识。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 道路模式 | Road mode | 选项 | 道路线 | 道路线、道路中心花池、中心花池和自行车道 | 花池替换中心线，加自行车道还会替换边缘线。 |
| 驾驶位置 | Driving side | 选项 | 靠右 | 靠左或靠右 | 双线中实线和虚线反了，先检查这一项。 |
| 车道宽 | Lane width | 数值 | 3.5 m | 单车道 | 多车道也只填一条车道的宽度。 |
| 线宽／双线净距 | Line width / double gap | 数值 | 0.15 / 0.15 m | 尺寸参数 | 分别控制一条线的宽度、两条线之间的空白。 |
| 虚线长度／间隔 | Dash / gap | 数值 | 2 / 4 m | 尺寸参数 | 默认每 6 米重复一组。 |
| 减速标线 | Slowdown markings | 选项 | 关闭 | 纵向块或横向条 | 默认减速段长 20 米、间距 3 米，路段过短会跳过。 |

**输出**：按所选模式生成网格（默认）或 NURBS 对象。

**备注**：手里只有一条中心线时，先生成路面和边线。多段路的配对顺序是第 1、2 条一组，第 3、4 条一组，依此类推。
