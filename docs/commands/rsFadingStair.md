# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFadingStair：右键点击 rsFadingStairVertical 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a1cce2f9-310f-53b8-9a13-4a5b823f4b36.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a1cce2f9-310f-53b8-9a13-4a5b823f4b36.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFadingStair · 渐变楼梯

> [rsMenu](./rsMenu) → **建筑** → 渐变楼梯

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsFadingStairVertical](./rsFadingStairVertical) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：用两条曲线控制楼梯两边的形态，让踏步逐渐收束。适合台阶与广场、坡地自然衔接的地方。

![rsFadingStair · 渐变楼梯效果](../assets/rsFadingStair/image1.png)
*渐变楼梯：踏步端部随曲线渐隐消失，从左下到右上呈自由曲线造型*

**调用**：在 Rhino 命令行输入 `rsFadingStair`（打开设置窗口）

## 界面怎么用

选好两条基础曲线才会打开面板。先用左、中、右比较踏步收束的位置，再输入小数微调。

<ClientShot command file="rsFadingStair-zh.png" alt="rsFadingStair · 渐变楼梯" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 依次选择两条基础曲线，等渐变楼梯面板打开。
2. 输入踏步数，在快捷位置里选左、中或右。也可以直接输入 0 到 1 之间的数值。
3. 转动视图检查橙色预览，满意后点生成。取消会放弃预览。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 楼梯踏步数 | Step count | 整数 | 12 | 3–9999 | 单次最多计算 1024 个区段，踏步数加一不能超过这个值。 |
| 渐变位置 | Fade position | 数值 | 0 | 0–1 | 左为 0，中为 0.5，右为 1。 |

**输出**：由两条基础曲线渐变生成的渐消楼梯

**备注**：需要保持竖直踢面时，试试 [rsFadingStairVertical](./rsFadingStairVertical)。
