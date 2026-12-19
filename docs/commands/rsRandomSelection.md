# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomSelection：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/006465b0-9925-5871-8ffe-32f5bd11260c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/006465b0-9925-5871-8ffe-32f5bd11260c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomSelection · 随机选择

> [rsMenu](./rsMenu) → **选择** → 随机选择

[← 返回命令目录](/commands/)

**功能**：从一批物件里随机挑一部分。比如给一排树换颜色，先随机选一些，再对选中的树统一改材质。

**调用**：在 Rhino 命令行输入 `rsRandomSelection`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRandomSelection/example.svg'
</script>

## 操作示意

左图有 24 个圆。即使给每个圆 50% 的机会，也不一定刚好选中 12 个。

<ClientShot command :image-src="viewportImage" file="rsRandomSelection-zh.png" alt="rsRandomSelection · 随机选择" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择参与抽取的物体，回车确认。
2. 输入百分比，例如 50，回车查看选中结果。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 百分比 | Percentage | 数值 | 首次 50 | 0–100 | 后续沿用上次设置。0 全不选，100 全选。 |

**输出**：每个候选对象独立抽取，几何和属性都保持不变。

**备注**：希望物件沿一条线由疏到密时，用 [rsGradientSelcectByCrv](./rsGradientSelcectByCrv)。
