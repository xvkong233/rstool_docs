# <span class="rstool-command-icon rstool-command-icon--heading" title="rsColumn：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/23105178-03fc-477b-b451-b717c955d025.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/23105178-03fc-477b-b451-b717c955d025.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsColumn · 放置柱子

> [rsMenu](./rsMenu) → **建筑** → 放置柱子

[← 返回命令目录](/commands/)

**功能**：在 Rhino 中连续放置圆柱或矩形柱，可按方向点或墙线定位。

**调用**：在 Rhino 命令行输入 `rsColumn`（打开设置窗口）

## 界面怎么用

做一排同尺寸的柱子，先把截面和高度设好，再在视口连续落点。矩形柱需要跟墙转时，用沿墙定位。

<ClientShot command file="rsColumn-zh.png" alt="rsColumn · 放置柱子" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选圆形或矩形截面，输入直径或宽、深，再设柱高和底标高。
2. 直接放置时在视口拾取柱位。需要定向可用“两点定向”，或在“沿墙对齐”模式下顺着识别到的墙体放置。
3. 连续放置所需的柱，完成后点“结束放置”。选中生成的柱可在属性面板继续修改。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 截面 | Section | 选项 |  | 圆形、矩形 | 圆柱填直径，矩形柱分别填宽度和深度。 |
| 柱高与底标高 | Height and base elevation | 选项 |  |  | 底标高决定柱脚的位置，柱高从柱脚起算。 |
| 定位 | Placement | 选项 |  |  | 直接放置矩形柱可手填角度。两点定向取第二个点定方向，沿墙对齐则使用墙线。 |

**输出**：可单独选择和编辑的参数柱。

**备注**：矩形柱的手动角度用于直接放置。两点和沿墙模式分别以方向点和墙线决定方向。要交给需要普通 Brep 的后续命令，可用 [rsColumnToGeometry](/commands/rsColumnToGeometry)。

需要参数柱的二维投影或构件边线时，可直接用 [Make2D](./rsColumnMake2D) 或 [DupEdge](./rsColumnDupEdge)，保留可编辑的原对象。

## 矩形柱怎么定方向

已知角度时用直接放置，先填角度再点柱位。斜向轴网上用两点定向，第一点定位置，第二点顺着轴线点。沿墙排柱时选沿墙对齐，先在预览里检查长边方向。
