# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFadingStairVertical：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a1cce2f9-310f-53b8-9a13-4a5b823f4b36.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a1cce2f9-310f-53b8-9a13-4a5b823f4b36.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFadingStairVertical · 竖向渐变楼梯

> [rsMenu](./rsMenu) → **建筑** → 竖向渐变楼梯

[← 返回命令目录](/commands/)

**功能**：在两条曲线之间做竖向渐变楼梯。让踢面保持竖直，同时把踏步高度逐渐收小。

![rsFadingStairVertical · 竖向渐变楼梯效果](../assets/rsFadingStairVertical/image1.png)
*竖向渐变效果。对比普通渐变楼梯时，重点看踢面的方向。*

**调用**：在 Rhino 命令行输入 `rsFadingStairVertical`（打开设置窗口）

## 界面怎么用

先选两条基础曲线。竖向渐变从中间位置开始预览，切到左或右，再从侧面看踏步如何收束。

<ClientShot command file="rsFadingStairVertical-zh.png" alt="rsFadingStairVertical · 竖向渐变楼梯" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 依次选择两条基础曲线，等渐变楼梯面板打开。
2. 输入踏步数，在快捷位置里选左、中或右。也可以直接输入 0 到 1 之间的数值。
3. 转动视图检查橙色预览，满意后点生成。取消会放弃预览。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 楼梯踏步数 | Step count | 整数 | 12 | 1–999 | 复杂曲线先少做几级看效果。 |
| 渐变位置 | Fade position | 数值 | 0.5 | 0–1 | 左为 0，中为 0.5，右为 1。 |

**输出**：竖向渐消楼梯 Brep

**备注**：想让踏步沿曲线倾斜渐隐，可以对比 [rsFadingStair](./rsFadingStair)。
