# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomTrimCurve：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/66c69789-a95f-5b0a-bc0b-869fff4e02f0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/66c69789-a95f-5b0a-bc0b-869fff4e02f0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomTrimCurve · 随机修剪曲线

> [rsMenu](./rsMenu) → **曲线** → 随机修剪曲线

[← 返回命令目录](/commands/)

**功能**：把一排线的端头随机剪短，做出长短错落的格栅、栏杆或装饰线。只想让上沿有变化时，可以固定下端。

**调用**：在 Rhino 命令行输入 `rsRandomTrimCurve`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRandomTrimCurve/image1.png'
</script>

## 视口示例

下排是原线，上排是裁剪效果。**命令直接修改原线，图中两排是为了对比。** 先用 Rhino 的 Dir 检查每条线的方向。

<ClientShot command :image-src="viewportImage" file="rsRandomTrimCurve-zh.png" alt="rsRandomTrimCurve · 随机修剪曲线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一组曲线，按 Enter。想让下边对齐时，先把曲线方向统一成从下往上。
2. 按模型单位填写最小和最大裁剪长度，再选起点、终点或两端。
3. 按 Enter 执行。上面的例子只想剪上沿时，选「终点」。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 最小／最大裁剪长度 | MinLength / MaxLength | 数值 | 1 / 2 | 均非负 | 填的是要剪掉的长度。最小值大于最大值时会自动交换。 |
| 裁剪模式 | Mode | 选项 | 两端 | 起点、终点、两端 | 两端分别随机取值。例如 1 到 2 的范围，两端合计会剪掉 2 到 4。 |

**输出**：用剪短后的曲线替换原线。

**备注**：如果两端要剪的长度加起来达到或超过原线长度，这条线会跳过。短线没变化时先减小范围。
