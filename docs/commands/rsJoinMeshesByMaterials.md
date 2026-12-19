# <span class="rstool-command-icon rstool-command-icon--heading" title="rsJoinMeshesByMaterials：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/aec84ebe-7904-58ad-be75-3893aa4dabfc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/aec84ebe-7904-58ad-be75-3893aa4dabfc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsJoinMeshesByMaterials · 按材质合并网格

> [rsMenu](./rsMenu) → **网格** → 按材质合并网格

[← 返回命令目录](/commands/)

**功能**：把零散网格按材质分组，合成更少的对象。例如把一批同材质玻璃合起来，窗框仍可单独选。

**调用**：在 Rhino 命令行输入 `rsJoinMeshesByMaterials`（命令行交互）

<script setup>
import viewportImage from '../assets/rsJoinMeshesByMaterials/example.svg'
</script>

## 操作示意

颜色代表材质，虚线代表合并后的对象范围。合并不会把远处的网格拉到一起。

<ClientShot command :image-src="viewportImage" file="rsJoinMeshesByMaterials-zh.png" alt="rsJoinMeshesByMaterials · 按材质合并网格" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 框选一批网格，或明确选「整个文档」处理全部可编辑网格。
2. 默认只合并同层同材质网格。需要忽略图层时才选「允许跨层」。
3. 核对命令行列出的原件数、结果数和跨层情况，选「执行合并」。按 Esc 可退出。

**输出**：成组网格由合并结果替换，落单的网格保留。

**备注**：结果沿用组内首个有效网格的图层、群组和属性。跨层合并前先确认后续是否还需要分层控制。合并不会焊接接缝。
