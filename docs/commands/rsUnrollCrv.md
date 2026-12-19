# <span class="rstool-command-icon rstool-command-icon--heading" title="rsUnrollCrv：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/549f7ff1-3a2e-5359-99ec-74aa25c5dac8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/549f7ff1-3a2e-5359-99ec-74aa25c5dac8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsUnrollCrv · 曲线展直

> [rsMenu](./rsMenu) → **曲线** → 曲线展直

[← 返回命令目录](/commands/)

**功能**：想知道一条弯曲的路径拉直以后有多长？选中它，命令会从起点画出一条等长直线，方便标注和比较长度。

**调用**：在 Rhino 命令行输入 `rsUnrollCrv`（命令行交互）

<script setup>
import viewportImage from '../assets/rsUnrollCrv/image1.png'
</script>

## 视口示例

黑色是原曲线，红色是等长直线。两条线从同一点出发。视口的观察角度会影响它们看起来的方向。

<ClientShot command :image-src="viewportImage" file="rsUnrollCrv-zh.png" alt="rsUnrollCrv · 曲线展直" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一条曲线。想换直线的起点时，可以事先用 Rhino 的 Dir 检查或反转原线方向。
2. 在原曲线起点附近找新增的直线，用 Length 对照两条线的长度。

**输出**：保留原线，从起点沿世界 X 轴正方向新建等弧长直线。

**备注**：不会按当前构造平面改变方向。若原线正好沿世界 X 轴正向，结果可能重合。
