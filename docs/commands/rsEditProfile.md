# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEditProfile：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/40c2e794-3e17-59b4-9adb-f66c27dff672.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/40c2e794-3e17-59b4-9adb-f66c27dff672.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEditProfile · 编辑立面轮廓

> [rsMenu](./rsMenu) → **建筑** → 编辑立面轮廓

[← 返回命令目录](/commands/)

**功能**：在 Rhino 视口里改墙、幕墙或窗的外轮廓。可以画斜墙顶、把矩形窗改成拱窗，也可以把自定义轮廓嵌成幕墙。

**调用**：在 Rhino 命令行输入 `rsEditProfile`（命令行交互）

<script setup>
import viewportImage from '../assets/rsEditProfile/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「画目标外轮廓」和「核对新轮廓」的说明。

<ClientShot command :image-src="viewportImage" file="rsEditProfile-zh.png" alt="rsEditProfile · 编辑立面轮廓" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一件三维参数墙、幕墙或窗。接下来看 Rhino 命令行，选项会随对象变化。
2. 弧墙选 OnWall 沿实际弧长定位，或选 Project 按起终点的弦向正投影。
3. 有闭合曲线用 Pick，现场画用 Draw。要在现有轮廓上改，先用 Unroll 输出展开线，修改并闭合后再用 Pick。
4. 做圆拱可选 Arch。普通墙要嵌幕墙时选 Embed，用 Style 选样式，FlipExterior 调室外侧。检查洞口后确认。需要恢复时选 Reset。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 弧墙轮廓基准 | Profile reference | 选项 |  | 沿墙、正投影 | 按墙面展开图作图时选沿墙，按正立面作图时选正投影。两种方式的水平长度可能不同。 |

**输出**：更新后的参数建筑构件，或嵌入所选墙体开口的幕墙。

**备注**：直墙的沿墙与正投影基准重合。窗的轮廓可以从矩形改成拱形等闭合形状，保留适用的窗型设置。要从轮廓新建异形窗，用 [rsWindow](/commands/rsWindow) 的“轮廓建窗”。
