# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMeshColorPaint：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b75ce78f-6052-57fe-ab68-0257e1227f90.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b75ce78f-6052-57fe-ab68-0257e1227f90.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMeshColorPaint · 网格笔刷

> [rsMenu](./rsMenu) → **表皮** → 网格笔刷

[← 返回命令目录](/commands/)

**功能**：在网格顶点上刷出黑白渐变，给 [rsTileMeshBlendByColor](./rsTileMeshBlendByColor) 指定哪些区域偏向 A 或 B。

**调用**：在 Rhino 命令行输入 `rsMeshColorPaint`（打开设置窗口）

## 界面怎么用

看清当前笔刷是黑还是白。先把半径调到能盖住几排顶点，再调整强度。

<ClientShot command file="rsMeshColorPaint-zh.png" alt="rsMeshColorPaint · 网格笔刷" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张网格。没有顶点色时，先从白色底开始。
2. 在网格上拖动绘色，Ctrl 切换黑白，Ctrl + Z 撤回一笔。
3. 选择是否在应用后平滑过渡。按回车或点「完成」保存，Esc 放弃。

## 效果示例

![左侧是白色网格，右侧是一串笔触经过 3 次平滑后的顶点色。每个圆点对应一个网格顶点。](../assets/rsMeshColorPaint/example.svg)
*左侧是白色网格，右侧是一串笔触经过 3 次平滑后的顶点色。每个圆点对应一个网格顶点。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 半径 | Radius | 数值 | 约 2 m | 模型单位 | 按模型大小调整。 |
| 硬度 / 强度 | Hardness / strength | 数值 | 0.5 / 0.5 | 各 0–1 | 硬度低时边缘更柔和。 |
| 平滑次数 / 强度 | Smoothing passes / strength | 数值 | 3 / 0.65 | 启用后生效 | 处理颜色过渡，不移动顶点。 |

**输出**：修改原网格顶点色，网格形状不变。

**备注**：笔刷只影响范围内的顶点。刷了没有变化时，先放大半径，或换一块顶点更密的网格。
