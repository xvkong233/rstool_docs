# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveLayerObjs：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/56949ccf-e721-546f-a0a2-462365762cab.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/56949ccf-e721-546f-a0a2-462365762cab.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveLayerObjs · 移动图层对象

> [rsMenu](./rsMenu) → **图层** → 移动图层对象

[← 返回命令目录](/commands/)

**功能**：用几个参考物体找出源图层，再把这些层上的全部对象搬到一个目标层。适合整理导入模型，同时保留随层材质的外观。

**调用**：在 Rhino 命令行输入 `rsMoveLayerObjs`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMoveLayerObjs/example.svg'
</script>

## 操作示意

A 层有两个物体，B 层有一个。各选一个作参考，三个都会移入 C。

<ClientShot command :image-src="viewportImage" file="rsMoveLayerObjs-zh.png" alt="rsMoveLayerObjs · 移动图层对象" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先核对参考物体所在层。选到图块时，内部嵌套成员所在的层也会成为来源。
2. 选参考物体并回车。在 Rhino 图层列表中选一个可见、未锁定的目标层。
3. 确认目标层后检查原层和目标层，再用渲染模式核对材质。

**输出**：移层后保留源图层。原本随层的材质改为按对象指定。

**备注**：只想移动选中的几件物体时，用 Rhino 的对象属性改图层。处理共享块定义内的对象会影响使用该定义的其他实例。
