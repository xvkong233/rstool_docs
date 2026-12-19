# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectSubDEdgeDirection：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9bd0119e-e2ab-5aa4-9eba-9461a5589bd6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9bd0119e-e2ab-5aa4-9eba-9461a5589bd6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectSubDEdgeDirection · 选择SubD同向边

> [rsMenu](./rsMenu) → **SubD 辅助** → 选择SubD同向边

[← 返回命令目录](/commands/)

**功能**：点一条 SubD 控制网边，把相连四边面区域里同一个方向的边一起选中。要统一调一组横向折痕时就很方便。

**调用**：在 Rhino 命令行输入 `rsSelectSubDEdgeDirection`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSelectSubDEdgeDirection/example.svg'
</script>

## 操作示意

从中间一条横边出发，结果是整片四边网里的多排横边。网格弯曲时，方向由相邻边的连接关系决定。

<ClientShot command :image-src="viewportImage" file="rsSelectSubDEdgeDirection-zh.png" alt="rsSelectSubDEdgeDirection · 选择SubD同向边" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 用子对象选择点一条 SubD 控制网边，也可以在启动命令后再点。
2. 预选多条时按提示指定起始边，随后检查高亮范围。

**输出**：得到一组同向边的选集，控制网形状不变。

**备注**：方向通过四边面传递，遇到三角面或其他非四边面会中断。要继续选另一侧，可以从另一侧重新取起始边。
