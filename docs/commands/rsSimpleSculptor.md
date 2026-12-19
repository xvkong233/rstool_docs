# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSimpleSculptor：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/57e3d22e-6358-5779-8395-1bedac49cca4.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/57e3d22e-6358-5779-8395-1bedac49cca4.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSimpleSculptor · 快速雕刻工具

> [rsMenu](./rsMenu) → **网格** → 快速雕刻工具

[← 返回命令目录](/commands/)

**功能**：像用画笔一样在网格上堆坡、压坑或整平。做地形时，先用大笔刷带出山脊，再换小笔刷修坡脚。

**调用**：在 Rhino 命令行输入 `rsSimpleSculptor`（打开设置窗口）

## 界面怎么用

从上往下依次选笔刷、调笔触、设置边界和镜像。笔刷只能推动已有顶点，网格太粗时再打开细分。

<ClientShot command file="rsSimpleSculptor-zh.png" alt="rsSimpleSculptor · 快速雕刻工具" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先复制一份网格备用，再选一个可编辑的普通网格。
2. 选隆起、下降或整平，在网格上按住鼠标左键拖动。
3. 按 Ctrl + Z 退回上一笔。满意后按回车或点「完成」，不保留就点「取消」。

## 效果示例

![在同一处连续轻刷隆起，平网格逐渐鼓起。这里关闭了笔画后细分，方便对比顶点的移动。](../assets/rsSimpleSculptor/result.png)
*在同一处连续轻刷隆起，平网格逐渐鼓起。这里关闭了笔画后细分，方便对比顶点的移动。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 半径 / 位移 | Radius / displacement | 数值 | 1 m / 0.1 m | 模型单位 | 半径管范围，位移管起伏。 |
| 半径变化 | Radius variation | 选项 | 固定 | 固定、平滑随机、渐大、渐小 | 初始倍率为 0.5 到 1.5，过渡距离为 6 倍半径。 |
| 强度 / 硬度 | Strength / hardness | 数值 | 0.55 / 0.35 | 笔刷设置 | 配合六种曲线控制每笔的深浅和边缘。 |
| 笔画后四边细分 | Quad subdivision after stroke | 选项 | 开 | 开 / 关 | 默认细分等级 2，最小细分边长 0.25 m。 |

**输出**：完成后直接替换原网格。

**备注**：一笔刷得太重，先降低强度。笔画边缘像台阶，试着放大半径或换一条平缓的衰减曲线。
