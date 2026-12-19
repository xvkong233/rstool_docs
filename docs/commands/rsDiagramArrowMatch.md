# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDiagramArrowMatch：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0b2650ad-71e2-5b26-a61b-dd766dc20f23.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0b2650ad-71e2-5b26-a61b-dd766dc20f23.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDiagramArrowMatch · 匹配示意箭头样式

> [rsMenu](./rsMenu) → **出图** → 匹配示意箭头样式

[← 返回命令目录](/commands/)

**功能**：选一支满意的箭头做样板，把它的线型、宽度和箭头形状一次套给多条路线。

**调用**：在 Rhino 命令行输入 `rsDiagramArrowMatch`（命令行交互）

<script setup>
import viewportImage from '../assets/rsDiagramArrowMatch/example.svg'
</script>

## 操作示意

先选上方样板，再选下方目标。检查弯道是否还在原来的位置。

<ClientShot command :image-src="viewportImage" file="rsDiagramArrowMatch-zh.png" alt="rsDiagramArrowMatch · 匹配示意箭头样式" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，先选择一个作为样式来源的 RSTool 分析箭头。
2. 再选择需要匹配样式的目标箭头，可多选，按 Enter 确认。
3. 查看成功和失败提示，检查目标箭头的显示效果。

**输出**：把一个 RSTool 分析箭头的样式批量刷给其他分析箭头，快速统一分析图表达。

**备注**：匹配内容包括宽度、箭头大小与样式、线型与比例、箭头位置及渐细设置；目标继续沿自己的路径生成，来源箭头不改。只识别带有 RSTool 分析箭头数据的对象，普通曲线或已丢失数据的几何不能直接匹配。同一箭头组会去重处理；个别目标失败会单独报告。无需数值参数窗口。
