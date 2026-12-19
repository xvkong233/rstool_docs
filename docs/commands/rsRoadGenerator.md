# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRoadGenerator：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9e6948cf-842c-5c6f-86d9-1fadd899a93b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9e6948cf-842c-5c6f-86d9-1fadd899a93b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRoadGenerator · 道路生成

> [rsMenu](./rsMenu) → **场地与地形** → 道路生成

[← 返回命令目录](/commands/)

**功能**：按道路等级给中心线设置宽度，一次生成平面路网、交叉口和道路边线。只有一条路也可以做。

**调用**：在 Rhino 命令行输入 `rsRoadGenerator`（打开设置窗口）

## 界面怎么用

每一行对应一种路宽。只有主路时，填好第一行就能预览。橙色看路段，绿色看交叉口，放大短支路的端头检查有没有漏接。

<ClientShot command file="rsRoadGenerator-zh.png" alt="rsRoadGenerator · 道路生成" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在同一水平面画好开放的道路中心线。按等级分别拾取，每条曲线只分配一次。
2. 按模型单位输入整条路的宽度，预览主次道路相交的位置。遇到缺段，先检查线段是不是比路宽还短。
3. 点「创建道路」。需要标线时，保留每段路左右两侧的边线。

## 效果示例

![平面路网示例。三种路宽在交叉口处衔接。](../assets/rsRoadGenerator/image1.png)
*平面路网示例。三种路宽在交叉口处衔接。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 一级／二级／三级路宽 | Class 1 / 2 / 3 width | 数值 | 30 / 20 / 10 m | 大于模型公差的 4 倍 | 这里填全宽。毫米模型中的 10 米要填 10000。 |
| 中心线 | Centrelines | 曲线 | 未选择 | 每级最多 512 条，合计最多 1024 条 | 同宽的路可以放在同一级。 |

**输出**：生成路面、交叉口面和成对的道路边线。

**备注**：接着用 [rsRoadLine](./rsRoadLine) 画标线。道路要沿山坡起伏时，改用 [rsTerrainRoad](./rsTerrainRoad)。
