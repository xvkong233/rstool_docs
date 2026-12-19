# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAssignLayerMaterialToObj：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/156d11bf-f2ff-517c-907e-11cc75903b06.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/156d11bf-f2ff-517c-907e-11cc75903b06.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAssignLayerMaterialToObj · 图层材质赋给对象

> [rsMenu](./rsMenu) → **图层** → 图层材质赋给对象

[← 返回命令目录](/commands/)

**功能**：一件家具要换层，材质还想保留。先把它现在随层使用的材质直接指定给物体，再换图层。

**调用**：在 Rhino 命令行输入 `rsAssignLayerMaterialToObj`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAssignLayerMaterialToObj/example.svg'
</script>

## 操作示意

图中两个物体原来都用 A 层的橡木材质。只处理左边这件，右边仍然随层。

<ClientShot command :image-src="viewportImage" file="rsAssignLayerMaterialToObj-zh.png" alt="rsAssignLayerMaterialToObj · 图层材质赋给对象" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择要保留材质的物体，回车。默认只处理选中的随层材质对象。
2. 需要整层处理才切换到「涉及图层全部对象」。核对未选中、共享块成员、隐藏和锁定的数量。
3. 选「确认应用」，到对象属性里查看材质来源。

**输出**：匹配对象改为按对象指定材质，几何和所在图层不动。

**备注**：扩大范围时，嵌套块涉及的图层也会纳入。修改共享定义成员会影响其他实例。
