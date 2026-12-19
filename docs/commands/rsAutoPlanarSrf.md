# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoPlanarSrf：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3837080f-034d-5a02-b232-be07ba3deeec.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3837080f-034d-5a02-b232-be07ba3deeec.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoPlanarSrf · 一键封面

> [rsMenu](./rsMenu) → **曲面** → 一键封面

[← 返回命令目录](/commands/)

**功能**：把平面线稿里围住的区域一次做成面。比如导入一张平面图，可以只给需要的房间封面，把中庭留空。

**调用**：在 Rhino 命令行输入 `rsAutoPlanarSrf`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAutoPlanarSrf/example.svg'
</script>

## 操作示意

在 Rhino 视口里直接点选。下图用颜色区分要生成的面，虚线框表示取消选择的区域。

<ClientShot command :image-src="viewportImage" file="rsAutoPlanarSrf-zh.png" alt="rsAutoPlanarSrf · 一键封面" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择轮廓和分隔线，按 Enter。命令会识别线条所在的平面、相交的边界和内圈，命令行会汇报区域数和未处理问题。
2. 预览默认全选，单击可以取消或恢复某个区域。只想做少数几个房间时，先「全部取消」，再逐个点选。
3. 遇到漏面，先看缺口。小缝可调整最大补缝距离，复杂线头用「局部修线」。回到预览后检查孔洞和选中数量，按 Enter 生成。

## 效果示例

![实算示例。用外框、内框和三条分隔线生成四块平面，左侧内框留空。颜色仅用于区分结果。](../assets/rsAutoPlanarSrf/result.png)
*实算示例。用外框、内框和三条分隔线生成四块平面，左侧内框留空。颜色仅用于区分结果。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 最大补缝距离 | MaxGap | 数值 | 首次为模型公差的 10 倍 | 不小于模型公差 | 控制自动尝试连接小缺口的范围。 |
| 区域选择 | SelectAll / SelectNone | 选项 | 全选 | 全选、全不选、单击切换 | 点预览面可反复切换。 |
| 局部修线 | EditCurves | 选项 | 按需 | 当前选线范围 | 进入 [查找线头](./rsFindCurveGaps) 的交互修复流程。 |

**输出**：每个选中的区域生成独立平面，保留原始曲线。

**备注**：**局部修线会改动源线。** 退出封面预览后，已经确认的修线仍然保留，可单独撤销。模型中有刻意留出的开口时，别把补缝距离设得过大。
