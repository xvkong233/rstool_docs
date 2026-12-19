# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCloseObjLayer：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0f898e7d-68fa-53ad-a4d6-912893293425.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0f898e7d-68fa-53ad-a4d6-912893293425.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCloseObjLayer · 关闭对象所在图层

> [rsMenu](./rsMenu) → **图层** → 关闭对象所在图层

[← 返回命令目录](/commands/)

**功能**：想暂时关掉配景，直接点一棵树，就能隐藏它所在图层的全部物体。

**调用**：在 Rhino 命令行输入 `rsCloseObjLayer`（命令行交互）

<script setup>
import viewportImage from '../assets/rsCloseObjLayer/example.svg'
</script>

## 操作示意

方块代表对象。左图只要点 A 层的一个物体，右图整层就一起隐藏。

<ClientShot command :image-src="viewportImage" file="rsCloseObjLayer-zh.png" alt="rsCloseObjLayer · 关闭对象所在图层" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先切到需要继续绘图的层。
2. 每个要关闭的图层选一个物体，回车。恢复显示时，在图层面板重新打开该层。

**输出**：关闭符合条件的图层，物体保留在原层。

**备注**：命令会跳过当前层、它的上级层、已锁定或隐藏的层和外部引用层。想保留底图可见时用 [rsLockObjLayer](./rsLockObjLayer)。
