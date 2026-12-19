# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCirclePacking：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/431e5c6f-ae50-5bcf-a76a-6e85241edade.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/431e5c6f-ae50-5bcf-a76a-6e85241edade.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCirclePacking · 圆形填充

> [rsMenu](./rsMenu) → **物理模拟** → 圆形填充

[← 返回命令目录](/commands/)

**功能**：在曲面上铺大小不一的圆，适合试排穿孔图案。可以让工具自动布点，也可以用一张灰度贴图控制哪一带的圆更大。

**调用**：在 Rhino 命令行输入 `rsCirclePacking`（打开设置窗口）

## 界面怎么用

按布点、半径与贴图、模拟的顺序看三个页签。先选目标，面板才会给出对应的尺寸和预览。

<ClientShot command file="rsCirclePacking-zh.png" alt="rsCirclePacking · 圆形填充" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选网格、曲面、多重曲面、挤出物或 SubD，先看自动布点。
2. 调整点数和半径范围。用贴图时先核对黑白方向，必要时重新布点。
3. 观察预览，圆仍挤在一起时先减少点数或缩小半径。确认后点「生成曲线并关闭」。

## 效果示例

![同一块矩形底板，左侧是 58 个初始点，右侧是开启边界限制后运行 350 步的圆。](../assets/rsCirclePacking/result.png)
*同一块矩形底板，左侧是 58 个初始点，右侧是开启边界限制后运行 350 步的圆。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 随机点数量 | Random points | 数值 | 200 | 1–20000 | 圆越多，先给每个圆留的空间越小。 |
| 半径 | Radii | 选项 | 按面积和点数 | 最小值至最大值 | 手动输入后关闭自动估算。 |
| 灰度影响 | Grayscale influence | 数值 | 1 | 0–1 | 0 为随机，1 完全随灰度。 |
| 松弛力度 | Relaxation | 数值 | 0.2 | 0.01–0.5 | 控制圆心移动。 |
| 迭代上限 | Iteration limit | 数值 | 1500 | 1–1000000 | 限制总计算步数。 |
| 每帧步数 | Steps per frame | 数值 | 5 | 1–100 | 控制预览刷新间的计算量。 |

**输出**：生成圆曲线，后续可用作切孔轮廓。

**备注**：边界限制也考虑内孔。狭窄处的圆可能小于最小半径，切孔前请核对净距。
