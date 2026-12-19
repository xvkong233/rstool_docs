# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRainFlowSimulation：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f882ee83-483b-55bf-b0cf-d2a4d904138d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f882ee83-483b-55bf-b0cf-d2a4d904138d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRainFlowSimulation · 雨流分析

> [rsMenu](./rsMenu) → **场地与地形** → 雨流分析

[← 返回命令目录](/commands/)

**功能**：在地形上放一组起点，沿下坡方向追踪雨水可能经过的路线。几条线汇在一起的地方，可以重点检查排水。

**调用**：在 Rhino 命令行输入 `rsRainFlowSimulation`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRainFlowSimulation/image1.png'
</script>

## 视口示例

图中上方的一排排点决定雨从哪里落下，地形上的折线记录水往哪里走。起点要先在 Rhino 里建好，参数在命令行设置。

<ClientShot command :image-src="viewportImage" file="rsRainFlowSimulation-zh.png" alt="rsRainFlowSimulation · 雨流分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选地形网格或曲面、多重曲面。用曲面时按提示设置转网格精度。
2. 选已有的 Rhino 点对象。它们沿世界 Z 轴投到地形上，落在地形外的点会跳过。
3. 输入每步移动距离和步数。局部沟谷转折多时，把步长减半、步数加倍，再对比流线。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 起点数 | Starting points | 数值 | 手动选择 | 1–10000 | 先稀疏布点，看清主方向后局部加密。 |
| 移动距离 | Step length | 数值 | 1 m | 大于 0 | 按模型单位输入，步长越短越容易跟上细小地形变化。 |
| 移动步数 | Step count | 数值 | 50 | 1–100000 | 所有起点的总步数不能超过 200 万。每次运行恢复默认值。 |

**输出**：生成径流折线。每步 0.5 米、走 100 步，计划追踪距离约为 50 米，实际路线可能提前结束。

**备注**：流线密度受起点分布影响，不能据此读出水量或积水深度。要看上游汇水面积，可用 [rsTerrainAnalysis](./rsTerrainAnalysis) 的汇流量。
