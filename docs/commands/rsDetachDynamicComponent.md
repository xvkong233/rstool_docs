# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDetachDynamicComponent：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/dc3d4e39-b0c8-57cc-85d2-585ea4cc952b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/dc3d4e39-b0c8-57cc-85d2-585ea4cc952b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDetachDynamicComponent · 分离动态组件

> [rsMenu](./rsMenu) → **动态组件** → 分离动态组件

[← 返回命令目录](/commands/)

**功能**：门的位置和开启角度定好以后，想直接切割门扇或调整局部细节，可以把这扇门分离为普通几何。

**调用**：在 Rhino 命令行输入 `rsDetachDynamicComponent`（命令行交互）

<script setup>
import viewportImage from '../assets/rsDetachDynamicComponent/example.svg'
</script>

## 操作示意

虚线表示整件动态组件。右图分离后仍保持当前形态，但失去参数联动。

<ClientShot command :image-src="viewportImage" file="rsDetachDynamicComponent-zh.png" alt="rsDetachDynamicComponent · 分离动态组件" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先调好实例尺寸和动作状态。以后还要改参数就先留一份副本。
2. 选中需要分离的动态实例并确认，检查命令行报告的成功数量。

**输出**：成功分离的实例变为普通几何。其他仍关联模板的实例保留联动。

**备注**：只想单独修改一份模板时，在组件选项中另存为独立模板，仍能保留参数。
