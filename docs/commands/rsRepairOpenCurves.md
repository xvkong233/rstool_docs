# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRepairOpenCurves：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/123b2116-1005-5452-8420-e4aed93d53fe.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/123b2116-1005-5452-8420-e4aed93d53fe.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRepairOpenCurves · 修复开放曲线

> [rsMenu](./rsMenu) → **曲线** → 修复开放曲线

[← 返回命令目录](/commands/)

**功能**：把断开的线段按端点距离接起来，适合修复从 CAD 导入、看着连上却无法封面的轮廓。

**调用**：在 Rhino 命令行输入 `rsRepairOpenCurves`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRepairOpenCurves/example.svg'
</script>

## 操作示意

假设图纸用毫米，缝宽 0.3，设 0.5 就能覆盖它。**修复会重建所选曲线，结果沿用第一条输入曲线的属性。** 图层或颜色不同的线建议分批处理。

<ClientShot command :image-src="viewportImage" file="rsRepairOpenCurves-zh.png" alt="rsRepairOpenCurves · 修复开放曲线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中同一条轮廓上的线段，避开附近原本就该断开的门洞和缝隙。
2. 在命令行调 Threshold，稍大于需要补的缝即可，按 Enter 执行。
3. 先检查端点是否已接上，再用 Rhino 的 SelOpenCrv 找出仍未闭合的线。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 修复阈值 | Threshold | 数值 | 模型绝对公差 | 大于 0 | 先按阈值连接相邻曲线，再尝试闭合首尾距离不超过阈值的曲线。 |

**输出**：以修复结果替换整组选线。较大的缺口可能仍保持开放。

**备注**：端点密集时别急着放大阈值。用 [rsFindCurveGaps](./rsFindCurveGaps) 逐个确认接到哪里更稳妥。
