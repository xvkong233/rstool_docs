# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCleanUpOverlappingCurves：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/37cf7b52-52f5-5158-b0c6-39d2369295ce.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/37cf7b52-52f5-5158-b0c6-39d2369295ce.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCleanUpOverlappingCurves · 清理重叠曲线

> [rsMenu](./rsMenu) → **曲线** → 清理重叠曲线

[← 返回命令目录](/commands/)

**功能**：导入 CAD 后，同一条边可能压着好几条线。这个命令会找出重复覆盖的部分，让你先看哪些原线会删掉、哪些线会重新合并。

**调用**：在 Rhino 命令行输入 `rsCleanUpOverlappingCurves`（命令行交互）

<script setup>
import viewportImage from '../assets/rsCleanUpOverlappingCurves/example.svg'
</script>

## 操作示意

图左把重叠的两条线错开，方便看清重复范围。图右模拟预览配色。**橙色粗线是要删的原线，蓝色细线是准备新建的合并线。**

<ClientShot command :image-src="viewportImage" file="rsCleanUpOverlappingCurves-zh.png" alt="rsCleanUpOverlappingCurves · 清理重叠曲线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 预选一组可编辑曲线，或运行命令后再选。确实要查整个文件时，选择「全部可编辑曲线」。
2. 看命令行确认范围和数量，分析过程中可以按 Esc 取消。
3. 对照橙色和蓝色预览，检查保留、删除和新增数量。按 Enter 执行，按 Esc 放弃。

**输出**：保留无需改动的对象，按确认的预览删除重复线、重建需要合并的部分。

**备注**：只在一点交叉的线没有重叠长度。要把交叉口切成独立线段，用 [rsSplitCrvAtIntersection](./rsSplitCrvAtIntersection)。
