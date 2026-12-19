# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMeshFrame：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c29fe541-5687-5561-857c-6bd14033a4f3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c29fe541-5687-5561-857c-6bd14033a4f3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMeshFrame · 网格框架

> [rsMenu](./rsMenu) → **网格** → 网格框架

[← 返回命令目录](/commands/)

**功能**：把网格的每个分格做成一圈框。做采光顶时先画好网格，框的走向就跟着分格走。

**调用**：在 Rhino 命令行输入 `rsMeshFrame`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMeshFrame/result.png'
</script>

## 效果对比

同一张 6 × 4 网格，按每个面缩放到 0.68。右图只保留外圈，中心是空的。

<ClientShot command :image-src="viewportImage" file="rsMeshFrame-zh.png" alt="rsMeshFrame · 网格框架" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一个或多个网格，回车确认。
2. 逐格处理选「每个面」。只想沿外圈收边，选「整个网格」。
3. 按比例输入缩放值，或切换到距离，输入收边尺寸。按回车查看结果。

## 效果示例

![原网格从平面过渡到下凹曲面。](../assets/rsMeshFrame/image1.png)
*原网格从平面过渡到下凹曲面。*

![同一分格生成的框架，观察转折处的框宽。](../assets/rsMeshFrame/image2.png)
*同一分格生成的框架，观察转折处的框宽。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 范围 | Scope | 选项 | 每个面 | 每个面 / 整个网格 | 多边形面组（Ngon）按一格处理，其余按三角面或四边面处理。 |
| 比例 | Scale | 数值 | 0.8 | 0.01–0.99 | 越接近 1，框越窄。 |
| 距离 | Distance | 数值 | 1 | ≥ 0.001 | 按模型单位收边，窄小面先试小值。 |

**输出**：新建框架网格，隐藏处理成功的原网格。

**备注**：要让窗和框对齐，先重新显示原网格，再用相同的范围和数值运行 [rsMeshWindow](./rsMeshWindow)。整个网格模式要求每个独立部分只有一圈开放边界，闭合网格或带内孔的部分请按面处理。
