# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPurgeDynamicComponentCache：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3a39e93d-72d3-5765-acfa-4615002de852.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3a39e93d-72d3-5765-acfa-4615002de852.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPurgeDynamicComponentCache · 清理动态组件缓存

> [rsMenu](./rsMenu) → **动态组件** → 清理动态组件缓存

[← 返回命令目录](/commands/)

**功能**：反复调过门宽、柜高或阵列数量，文件里可能留下不再用的组件块定义。这个命令用来清理这些旧版本。

**调用**：在 Rhino 命令行输入 `rsPurgeDynamicComponentCache`（命令行交互）

<script setup>
import viewportImage from '../assets/rsPurgeDynamicComponentCache/example.svg'
</script>

## 操作示意

示意图中，两个实例还在使用 A，只有已经失去引用的 B 可以清理。

<ClientShot command :image-src="viewportImage" file="rsPurgeDynamicComponentCache-zh.png" alt="rsPurgeDynamicComponentCache · 清理动态组件缓存" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在要整理的文档中直接运行，不用选择几何。
2. 查看命令行中的闲置派生块、源零件块和旧单位索引数量。

**输出**：清理闲置的动态组件数据，仍被引用的定义会保留。

**备注**：需要恢复时可用 Rhino 撤销。若清理数量为零，说明没有可安全清理的条目。
