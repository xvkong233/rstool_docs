# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMeshWindow：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d718e267-21be-5e20-8298-915c58bd3551.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d718e267-21be-5e20-8298-915c58bd3551.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMeshWindow · 网格开窗

> [rsMenu](./rsMenu) → **网格** → 网格开窗

[← 返回命令目录](/commands/)

**功能**：沿网格分格向内收边，留下中间的窗片。可以单独给窗片赋玻璃材质，再和框架叠在一起。

**调用**：在 Rhino 命令行输入 `rsMeshWindow`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMeshWindow/result.png'
</script>

## 效果对比

同一张 6 × 4 网格，按每个面缩放到 0.68。右图只保留中间的窗片，周围留缝。

<ClientShot command :image-src="viewportImage" file="rsMeshWindow-zh.png" alt="rsMeshWindow · 网格开窗" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一个或多个网格，回车确认。
2. 逐格处理选「每个面」。只想沿外圈收边，选「整个网格」。
3. 按比例输入缩放值，或切换到距离，输入收边尺寸。按回车查看结果。

## 效果示例

![原网格从平面过渡到下凹曲面。](../assets/rsMeshWindow/image1.png)
*原网格从平面过渡到下凹曲面。*

![沿漏斗形表面排列的窗片，观察转折处的间隙。](../assets/rsMeshWindow/image2.png)
*沿漏斗形表面排列的窗片，观察转折处的间隙。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 范围 | Scope | 选项 | 每个面 | 每个面 / 整个网格 | 多边形面组（Ngon）按一格处理，其余按三角面或四边面处理。 |
| 比例 | Scale | 数值 | 0.8 | 0.01–1 | 整网格模式下比例要小于 1。 |
| 距离 | Distance | 数值 | 1 | ≥ 0.001 | 按模型单位收边，窄小面先试小值。 |

**输出**：新建窗片网格，隐藏处理成功的原网格。

**备注**：要让窗和框对齐，先重新显示原网格，再用相同的范围和数值运行 [rsMeshFrame](./rsMeshFrame)。整个网格模式要求每个独立部分只有一圈开放边界，闭合网格或带内孔的部分请按面处理。
