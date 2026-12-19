# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFlipClosedMeshOutward：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7e7795ad-11a5-530b-92f8-11c573999e68.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7e7795ad-11a5-530b-92f8-11c573999e68.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFlipClosedMeshOutward · 闭合网格外翻

> [rsMenu](./rsMenu) → **网格** → 闭合网格外翻

[← 返回命令目录](/commands/)

**功能**：导入的封闭网格有些壳体里外颠倒时，一次把朝内的壳体翻到朝外。

**调用**：在 Rhino 命令行输入 `rsFlipClosedMeshOutward`（命令行交互）

<script setup>
import viewportImage from '../assets/rsFlipClosedMeshOutward/example.svg'
</script>

## 操作示意

把壳体想成一个密闭盒子。图中箭头表示法线，右边的箭头都指向盒子外部。

<ClientShot command :image-src="viewportImage" file="rsFlipClosedMeshOutward-zh.png" alt="rsFlipClosedMeshOutward · 闭合网格外翻" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中要检查的网格，可以多选。
2. 回车确认，命令逐个检查有效闭合网格中的独立壳体。
3. 用 Dir 抽查法线，尤其是导入模型里互不相连的部分。

**输出**：需要翻转的壳体就地修正后重新合并，开放网格跳过。

**备注**：若只有零散几个面方向不对，先统一面法线。破洞需要另外补齐。
