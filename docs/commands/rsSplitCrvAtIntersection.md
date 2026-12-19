# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSplitCrvAtIntersection：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/73675e04-1f36-52bb-afcc-07284518b1c5.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/73675e04-1f36-52bb-afcc-07284518b1c5.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSplitCrvAtIntersection · 交点处分割曲线

> [rsMenu](./rsMenu) → **曲线** → 交点处分割曲线

[← 返回命令目录](/commands/)

**功能**：把一组相交的曲线在交点处同时切开。比如路网里两条线十字交叉，分割后就可以单独选中某一侧的路段。

**调用**：在 Rhino 命令行输入 `rsSplitCrvAtIntersection`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSplitCrvAtIntersection/example.svg'
</script>

## 操作示意

左边两条线真正相交。右边把分好的四段稍微挪开，方便看清切口。实际端点仍在原来的交点上。

<ClientShot command :image-src="viewportImage" file="rsSplitCrvAtIntersection-zh.png" alt="rsSplitCrvAtIntersection · 交点处分割曲线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中需要互相分割的所有曲线，包括作为切线的那一条。
2. 按 Enter。命令按模型公差检查每一对曲线，重合段的两个端点也会作为分割位置。
3. 单击交点旁的一段，检查能否单独选中。

**输出**：用分段结果替换所选曲线。没有内部切点的线也可能重新生成，外形保持不变。

**备注**：俯视图看似交叉却没有切开时，检查 Z 高度。这个命令检查不同曲线之间的交点。想消除重复段可接着用 [rsCleanUpOverlappingCurves](./rsCleanUpOverlappingCurves)。
