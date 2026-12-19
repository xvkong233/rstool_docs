# <span class="rstool-command-icon rstool-command-icon--heading" title="rsExtractIsoCrvByNum：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4e95e04c-184d-5c51-862f-e43adc691f21.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4e95e04c-184d-5c51-862f-e43adc691f21.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsExtractIsoCrvByNum · 按数量提取等参线

> [rsMenu](./rsMenu) → **曲线** → 按数量提取等参线

[← 返回命令目录](/commands/)

**功能**：沿曲面自身的 U、V 方向抽取线条。做幕墙分格时，可以指定每张面分几格，也可以给出大致格宽，让程序按面大小估算份数。

**调用**：在 Rhino 命令行输入 `rsExtractIsoCrvByNum`（打开设置窗口）

## 界面怎么用

想让每块面都分成三份，用「按等分数」。希望大小不同的面上格宽接近，用「按指定距离」。下图可切换这两种设置。

<ClientShot command file="rsExtractIsoCrvByNum-zh.png" alt="rsExtractIsoCrvByNum · 按数量提取等参线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「选择曲面」，选一张或多张面后按 Enter。
2. 选模式，分别输入 U、V 的等分数或距离。只提一个方向就把另一个设为 0。
3. 看视口里的黄色预览。分格方向反了就勾「交换 U/V」，满意后点 OK。

## 效果示例

![曲面上的黄色等参线预览。面板设置以本页上方截图为准。](../assets/rsExtractIsoCrvByNum/image1.png)
*曲面上的黄色等参线预览。面板设置以本页上方截图为准。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| U / V 等分数 | U / V divisions | 数值 | 3 / 3 | 0–1000 | 等分数是间隔数。3 等分会尝试在含边界的 4 个位置取线。 |
| U / V 指定距离 | U / V distances | 数值 | 1 / 1 | 非负，模型单位 | 按曲面估算长度除以间距，取整得到份数。 |
| 交换 U/V | Swap U/V | 选项 | 关闭 | 开或关 | 对调两个方向的设置，原曲面不变。 |

**输出**：保留曲面，新增落在修剪范围内的等参线。

**备注**：指定距离用来估算数量。实际按曲面参数分格，弯曲处的格宽会有变化，碰到内孔还可能把一条线分成多段。
