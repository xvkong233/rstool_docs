# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSurfaceGap：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d5947d96-72ae-49a5-b431-917c19b3b84b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d5947d96-72ae-49a5-b431-917c19b3b84b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSurfaceGap · 曲面留缝

> [rsMenu](./rsMenu) → **曲面** → 曲面留缝

[← 返回命令目录](/commands/)

**功能**：把相邻板块的边界各自向内退一点，给拼缝留出空间。输入的是每块板单侧的退让距离。

**调用**：在 Rhino 命令行输入 `rsSurfaceGap`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSurfaceGap/example.svg'
</script>

## 操作示意

两块平齐的板要留 10 毫米缝，同时选两块，各退 5 毫米即可。**会替换处理成功的原面，需要保留原尺寸时先复制。**

<ClientShot command :image-src="viewportImage" file="rsSurfaceGap-zh.png" alt="rsSurfaceGap · 曲面留缝" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择独立的单面曲面，可选多张或群组。已经合成多重曲面的板块要先分成独立单面。
2. 按模型单位输入单侧退让距离，确认后检查接缝和整片板墙的外围。
3. 如果某些面没有变化，查看命令行的跳过原因。先在窄条板或尖角处减小距离重试。

## 效果示例

![实算示例。左边 15 张面紧密相邻，右边每张面沿四周内缩。为便于看清，示例放大了缝宽。](../assets/rsSurfaceGap/result.png)
*实算示例。左边 15 张面紧密相邻，右边每张面沿四周内缩。为便于看清，示例放大了缝宽。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 单侧退让距离 | One-sided inset | 数值 | 手动输入 | 大于模型绝对公差 | 毫米模型填 5，米模型填 0.005，都是退 5 毫米。 |

**输出**：用退让后保留的内部区域替换原面，无法验证的面会跳过。

**备注**：外边也会退让。两侧面不共面时，实际空间缝宽还与两面的夹角有关。
