# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainAnalysis：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/311c0425-1455-5f95-aaa9-8685c9ff199c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/311c0425-1455-5f95-aaa9-8685c9ff199c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainAnalysis · 地形分析

> [rsMenu](./rsMenu) → **场地与地形** → 地形分析

[← 返回命令目录](/commands/)

**功能**：把地形按高程、坡度、汇水或适建性等指标着色。比如选建筑位置，可以先找缓坡，再对照积水风险和朝向，看看哪些地块值得细看。

**调用**：在 Rhino 命令行输入 `rsTerrainAnalysis`（打开设置窗口）

## 界面怎么用

左边选分析内容，读图时把颜色和图例里的数值一起看。切到第二张图可以看建筑朝向的半球设置，以及怎样自己配低、中、高三种颜色。

<ClientShot command file="rsTerrainAnalysis-zh.png" alt="rsTerrainAnalysis · 地形分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张地形网格或一个曲面、多重曲面。选到曲面时，先按提示输入转网格精度。
2. 选分析类型，按用途选渐变色。分析建筑朝向时，确认场地所在半球。
3. 预览并核对图例，点「生成」。要比较两个指标，可以在同一份地形上分别生成结果，切换显示。

## 效果示例

![着色地形和数值图例示例。具体设置见上方新版面板。](../assets/rsTerrainAnalysis/image1.jpg)
*着色地形和数值图例示例。具体设置见上方新版面板。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 曲面转网格精度 | Surface meshing precision | 数值 | 首次 1 m | 最多 100 万个顶点 | 按当前模型单位输入。已有网格直接分析。 |
| 分析类型 | Metric | 选项 | 高程 | 11 种 | 下方按用途列出各指标。 |
| 渐变颜色 | Colour ramp | 选项 | 按面板选择 | 红黄绿、绿色、橙黄蓝、灰度、自定义 | 自定义时分别选低值、中值和高值的颜色。 |
| 图例标签数量 | Legend labels | 数值 | 3 | 2–20 | 增加标签能读到更多中间值，不改变分析精度。 |
| 半球朝向 | Hemisphere | 选项 | 北半球 | 北半球或南半球 | 仅影响建筑朝向适宜性。北半球偏好朝南，南半球偏好朝北。 |

**输出**：生成按指标着色的网格和对应的数值图例。

**备注**：

### 11 种分析怎么选

- **看地形起伏**。高程看高低，坡向看朝哪边，坡度看有多陡。凹凸看局部高低关系，粗糙度看周围面的方向差异（度）。地形曲率为正偏向谷地，为负偏向山脊。
- **看水往哪里走**。汇流量反映上游汇入的地表面积，不能直接当水量。积水风险（0–100）帮助定位低洼处，侵蚀风险用于找容易受冲刷的区域。
- **比较候选地块**。适建性综合坡度（60%）、粗糙度（20%）和积水风险（20%）。建筑朝向适宜性（0–100）更看重朝向（50%），其次是坡度（35%）和粗糙度（15%）。这些分值适合初筛，仍需结合现场条件判断。
