# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainRoad：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c794c05e-9ac3-500c-8967-0ab98d0f4612.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c794c05e-9ac3-500c-8967-0ab98d0f4612.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainRoad · 地形道路

> [rsMenu](./rsMenu) → **场地与地形** → 地形道路

[← 返回命令目录](/commands/)

**功能**：沿山地上的路线生成道路和两侧边坡。先让道路跟着地形走，找出太陡的路段，再试限坡修整，比较需要挖填的位置。

**调用**：在 Rhino 命令行输入 `rsTerrainRoad`（打开设置窗口）

## 界面怎么用

下图可以切换两种高程模式和弯道设置。**随地形**时，坡度超限只会提示。需要调整道路纵坡时选**限坡修整**。图中的限坡示例把采样间距从 5 米改成了 2 米。

<ClientShot command file="rsTerrainRoad-zh.png" alt="rsTerrainRoad · 地形道路" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张可编辑的地形网格，再选一条或多条开放路线。俯视图中每个位置应只有一个地面高度，立交上下层分开处理。
2. 设置道路全宽和每侧路肩宽度，个别路线可以单独改宽度。先用随地形快速预览，检查交叉口和陡坡。
3. 需要缓坡时，切到限坡修整，核对端点锁定和纵坡限制。坡脚接不到地面时，检查边坡比例、搜索距离和地形边界。
4. 检查弯道加宽、超高、标线和护栏，再创建道路。快速预览省略了最终接缝，生成后放大检查路肩和坡脚。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 道路全宽／单侧路肩 | Road width / shoulder per side | 数值 | 7 / 0.75 m | 米 | 路宽按整条路填，路肩按一侧填。 |
| 采样间距／交叉口半径 | Sample spacing / junction radius | 数值 | 5 / 4 m | 米 | 急弯或起伏明显的地方，可以缩小间距。 |
| 高程模式 | Elevation mode | 选项 | 随地形 | 随地形、限坡修整 | 前者沿中心线采地面高度，后者调整纵坡，默认锁定端点。 |
| 纵坡限制／横坡 | Grade limit / crossfall | 数值 | 12% / 2% | 百分比 | 纵坡看沿路方向，横坡看路面两侧的高差。 |
| 挖方坡／填方坡 | Cut / fill slope | 选项 | 1:1 / 1:1.5 | 最大接坡距离 80 m | 坡越缓，通常需要在路旁留出越宽的范围。 |
| 弯道加宽／超高 | Widening / banking | 选项 | 均关闭 | 0.5 m / 6% | 过渡长度默认 20 米。超高需要限坡修整。 |
| 附属设施 | Road features | 选项 | 标线开，护栏关 | 可分别切换 | 先看路面，再打开需要的设施。 |

**输出**：生成道路和修整后的地形网格，原地形保留并隐藏。需要退回时可以使用 Rhino 撤销。

**备注**：面板中的长度按米填写。需要估算挖填量时，显示原地形，再用 [rsTerrainBalance](./rsTerrainBalance) 先选原地形、后选修整后的地形。
