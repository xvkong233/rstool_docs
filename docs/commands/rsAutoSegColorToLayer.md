# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoSegColorToLayer：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/508e0fdc-3203-5bda-9bc3-2059e742325e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/508e0fdc-3203-5bda-9bc3-2059e742325e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoSegColorToLayer · 自动分段着色到图层

> [rsMenu](./rsMenu) → **图层** → 自动分段着色到图层

[← 返回命令目录](/commands/)

**功能**：按图层名给墙、树、道路等类别指定固定颜色，方便输出能区分场景类别的分色底图。

**调用**：在 Rhino 命令行输入 `rsAutoSegColorToLayer`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAutoSegColorToLayer/example.svg'
</script>

## 操作示意

示例用英文层名，也能匹配中文关键词。规则看本层的名称，图层里画的是什么不会改变匹配结果。

<ClientShot command :image-src="viewportImage" file="rsAutoSegColorToLayer-zh.png" alt="rsAutoSegColorToLayer · 自动分段着色到图层" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先把图层改成有明确含义的名字，比如墙、树或道路。
2. 运行后在命令行核对原色和目标色。每页最多十层，可选「下一页颜色」。
3. 默认保留非黑色。需要统一整套配色时，选「覆盖已设颜色」，复核后选「确认应用」。

**输出**：匹配到规则的本地图层按类别着色。没有匹配的层保持原色。

**备注**：层名同时包含多个关键词时，采用规则列表里第一条匹配项。黑色会被当作尚未设色。
