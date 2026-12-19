# <span class="rstool-command-icon rstool-command-icon--heading" title="rsVisibilityAnalysis：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/74061106-f292-5d86-b46c-fc3850605064.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/74061106-f292-5d86-b46c-fc3850605064.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsVisibilityAnalysis · 可见性分析

> [rsMenu](./rsMenu) → **分析** → 可见性分析

[← 返回命令目录](/commands/)

**功能**：想找最容易看到地标的街段，选观察面模式。想知道地标的哪一面最显眼，改用被观察建筑模式。

**调用**：在 Rhino 命令行输入 `rsVisibilityAnalysis`（打开设置窗口）

## 界面怎么用

这两种模式的着色对象不同，文末有一组结果图可以对照。

<ClientShot command file="rsVisibilityAnalysis-zh.png" alt="rsVisibilityAnalysis · 可见性分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在面板里分别选目标、观察面和可选遮挡物。
2. 选择分析模式，限制距离或保留 0，核对两组法线筛选。
3. 生成分析副本，按图例看可见比例。

## 效果示例

![观察面模式下的可见度结果网格](../assets/rsVisibilityAnalysis/image1.jpg)
*观察面模式：结果用颜色表示从观察面各点能够看到的目标面积比例。该图的图例上限为 50%。*

![目标建筑模式下的立面可见度结果](../assets/rsVisibilityAnalysis/image2.jpg)
*被观察建筑模式：目标侧的着色显示哪些面更容易从观察面看到。该图的图例上限为 15.8%。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 分析模式 | Mode | list | ObserverSurface | ObserverSurface / TargetBuilding | 观察面模式=分析哪些观察点能看到目标；被观察建筑模式=分析建筑哪些点被看到 |
| 最大距离 | MaxDistance | double | 0 | 0 – 100000000（模型单位），0 表示不限 | 超过该距离的视线被忽略；0=无限制 |
| 结果平滑 | SmoothingIterations | list | Light | NoSmooth=0 / Light=1 / Medium=3 | 可见性结果平滑强度；默认 1 |
| 结果色带 | ColorSchemeIndex | list | 5 | SunlightColorSchemes 方案列表 | 默认取索引 5 |
| 忽略观察面背向点 | FilterObserverBackfaces | toggle | true |  | 观察面模式下是否跳过背向点 |
| 只统计朝向观察面的目标点 | FilterTargetBackfaces | toggle | true |  | 被观察建筑模式下是否仅统计法线朝向观察者的点 |

**输出**：可见性百分比顶点着色网格 + 图例

**备注**：通过射线-网格遮挡判定可见性；最大距离 0 表示不限制。

结果默认写为新的着色网格，保留源几何。若本次要替换源对象，先明确选择替换，并在生成前核对界面显示的对象范围。
