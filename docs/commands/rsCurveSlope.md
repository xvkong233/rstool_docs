# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurveSlope：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ce14bfc9-9210-55b0-acbd-65dd503f2156.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ce14bfc9-9210-55b0-acbd-65dd503f2156.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurveSlope · 曲线坡度

> [rsMenu](./rsMenu) → **曲线** → 曲线坡度

[← 返回命令目录](/commands/)

**功能**：沿曲线在世界 XY 平面上的走向均匀升降。画坡道中心线时，已知坡度就填百分比，已知两头标高就让它按高差分配。

**调用**：在 Rhino 命令行输入 `rsCurveSlope`（打开设置窗口）

## 界面怎么用

图中用一条示例曲线计算了 5% 的坡度。先看视口里 S（起点）和 E（终点），再看面板下方两端的 Z 值。**默认会替换原线，需要对比请勾选「保留原曲线」。**

<ClientShot command file="rsCurveSlope-zh.png" alt="rsCurveSlope · 曲线坡度" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一条或多条开放曲线。闭合线要先在起坡处剪开。
2. 两端已有高差时选「自动读取端点高差」。等高的平面线可以填坡度或总高差，手动模式下勾「反向」可换起点。
3. 检查预览里的高程和坡度偏差。调整生成方式，确认是否保留原线后点「应用」。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 高度依据 | Height source | 选项 | 视端点而定 | 自动、坡度、总高差 | 所选曲线两端都已有明显高差时，优先自动读取。 |
| 坡度 | Slope | 数值 | 5% | 可正可负 | 平面路径长 20 米，填 5 就升高 1 米。 |
| 总高差 | Height difference | 数值 | 随选线估算 | 模型单位 | 填负值表示终点更低。 |
| 生成方式 | Method | 选项 | 精度优先 | 精度优先、保留控制点 | 保留控制点得到近似坡度，检查下方偏差后再用。 |

**输出**：按设置更新曲线或生成一份带坡度的副本。

**备注**：坡度的分母是路径在 XY 平面上的长度。路线弯曲时，用起终点之间的直线距离来算会有偏差。
