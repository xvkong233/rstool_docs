# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainEdit：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c79850b4-c259-530a-8bf1-57d099ebaf4c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c79850b4-c259-530a-8bf1-57d099ebaf4c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainEdit · 编辑地形

> [rsMenu](./rsMenu) → **场地与地形** → 编辑地形

[← 返回命令目录](/commands/)

**功能**：用闭合线圈出地形上要改的部分。挖一个直壁基坑用 Hole，想让场地边缘放坡接回原地形，就用 CutAndFill。

**调用**：在 Rhino 命令行输入 `rsTerrainEdit`（命令行交互）

<script setup>
import viewportImage from '../assets/rsTerrainEdit/image1.png'
</script>

## 视口示例

命令直接在 Rhino 命令行里操作。点图中的数字看边界和地形的关系。**成功后会替换所选地形，想做前后对比请先复制一份。**

<ClientShot command :image-src="viewportImage" file="rsTerrainEdit-zh.png" alt="rsTerrainEdit · 编辑地形" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一张可编辑的地形网格。在选网格或边界时，点命令行的 Mode 切换模式。
2. 选一条或多条闭合曲线。挖坑时输入深度，放坡时设置坡角，检查边界外是否留够了接坡空间。
3. 按 Enter 确认，核对命令行报告的成功数量，再看坑底、侧壁或坡脚是否符合预期。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 模式 | Mode | 选项 | 按命令行选择 | Hole / CutAndFill | 前者生成侧壁与底面，后者沿边界放坡。 |
| 挖坑深度 | HoleDepth | 数值 | 首次为 0，需输入 | 大于模型公差的 2 倍 | 按模型单位输入，成功后会记住实际深度。 |
| 坡角 | CutAndFillAngle | 数值 | 45° | 大于 0° 且小于 90° | 高差相同时，角度越小，占地越宽。 |

**输出**：用修整后的网格替换原地形，保留输入的边界曲线。

**备注**：漏了一块时，先检查那条线是否闭合。要算这次改动的挖填量，用 [rsTerrainBalance](./rsTerrainBalance) 对比备份和新地形。
