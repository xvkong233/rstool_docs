# <span class="rstool-command-icon rstool-command-icon--heading" title="rsUnlockAllLayers：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ed432ffc-5915-588d-ad80-ed9dea3a4c37.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ed432ffc-5915-588d-ad80-ed9dea3a4c37.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsUnlockAllLayers · 解锁所有图层

> [rsMenu](./rsMenu) → **图层** → 解锁所有图层

[← 返回命令目录](/commands/)

**功能**：清理接手的模型时，一次解除本地图层上的锁定，包括随父层切换而保留的锁定状态。

**调用**：在 Rhino 命令行输入 `rsUnlockAllLayers`（命令行交互）

<script setup>
import viewportImage from '../assets/rsUnlockAllLayers/example.svg'
</script>

## 操作示意

图中两把锁一起打开。不需要先选择物体或图层。

<ClientShot command :image-src="viewportImage" file="rsUnlockAllLayers-zh.png" alt="rsUnlockAllLayers · 解锁所有图层" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先确认哪些底图还要保持锁定。运行命令后，所有可处理的图层都会解锁。
2. 在图层面板检查锁定列，需要时重新锁住部分底图。

**输出**：解除本地图层锁定和持久锁定，外部引用层不变。

**备注**：隐藏的图层仍然隐藏，单独锁定的对象也不会自动解锁。
