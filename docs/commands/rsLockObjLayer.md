# <span class="rstool-command-icon rstool-command-icon--heading" title="rsLockObjLayer：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/73221404-8e39-5ae2-98b3-008984b26196.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/73221404-8e39-5ae2-98b3-008984b26196.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsLockObjLayer · 锁定对象所在图层

> [rsMenu](./rsMenu) → **图层** → 锁定对象所在图层

[← 返回命令目录](/commands/)

**功能**：把底图留在视口里做参照，同时避免误选。每层点一个物体，就能锁住相应的整层。

**调用**：在 Rhino 命令行输入 `rsLockObjLayer`（命令行交互）

<script setup>
import viewportImage from '../assets/rsLockObjLayer/example.svg'
</script>

## 操作示意

图中 A 和 B 作为参照层锁定，C 仍是当前层。

<ClientShot command :image-src="viewportImage" file="rsLockObjLayer-zh.png" alt="rsLockObjLayer · 锁定对象所在图层" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先切到准备继续工作的图层。
2. 选取底图、参考线等物体，回车确认。检查图层面板的锁图标。

**输出**：同一层只锁一次，并记录锁定状态。

**备注**：当前层和外部引用层会跳过。只需恢复个别层时，在图层面板逐层解锁。
