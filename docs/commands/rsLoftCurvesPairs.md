# <span class="rstool-command-icon rstool-command-icon--heading" title="rsLoftCurvesPairs：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/67341c0c-abc6-5485-9d83-56f6bdab301e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/67341c0c-abc6-5485-9d83-56f6bdab301e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsLoftCurvesPairs · 成对放样

> [rsMenu](./rsMenu) → **曲面** → 成对放样

[← 返回命令目录](/commands/)

**功能**：把一排断面按顺序两两放样，适合把弧形屋面拆成可以单独编辑的几跨。

**调用**：在 Rhino 命令行输入 `rsLoftCurvesPairs`（命令行交互）

<script setup>
import viewportImage from '../assets/rsLoftCurvesPairs/example.svg'
</script>

## 操作示意

中间那条线会用两次。依次选 A、B、C，先做 A–B，再做 B–C。

<ClientShot command :image-src="viewportImage" file="rsLoftCurvesPairs-zh.png" alt="rsLoftCurvesPairs · 成对放样" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 按构件延伸方向排好断面，检查曲线方向。闭合轮廓还要看接缝位置。
2. 依次点选至少两条曲线。需要严格控制配对时，逐条点选比框选更容易检查顺序。
3. 按 Enter 生成。若出现扭转，检查相邻曲线的方向和选择顺序。

## 效果示例

![实算示例。五条高低交替的圆弧生成四跨屋面，每种颜色代表一跨。](../assets/rsLoftCurvesPairs/result.png)
*实算示例。五条高低交替的圆弧生成四跨屋面，每种颜色代表一跨。*

**输出**：相邻断面之间分别生成放样曲面，保留原曲线。

**备注**：四条线会尝试生成三跨。若只要 A–B 和 C–D 两组，分两次运行即可。
