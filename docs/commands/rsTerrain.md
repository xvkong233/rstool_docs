# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrain：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/53f25ae8-256b-51a6-bc43-2b716802e7d5.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/53f25ae8-256b-51a6-bc43-2b716802e7d5.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrain · 地形网格

> [rsMenu](./rsMenu) → **场地与地形** → 地形网格

[← 返回命令目录](/commands/)

**功能**：把带高程的等高线、测量点或点云连成一张三角网格。几种数据可以一起选，例如用测量点补足等高线之间的山顶。

**调用**：在 Rhino 命令行输入 `rsTerrain`（命令行交互）

<script setup>
import viewportImage from '../assets/rsTerrain/image1.png'
</script>

## 视口示例

图左是已有高程的等高线，右边是连成的地形。这个命令没有独立面板，选好数据后按命令行提示操作。

<ClientShot command :image-src="viewportImage" file="rsTerrain-zh.png" alt="rsTerrain · 地形网格" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在侧视图确认等高线已经放在各自的高度。选曲线、点或点云，按 Enter。
2. 有等高线时，输入沿线取样的距离。只有散点时直接使用点位。只有点云等数据而没有曲线时，程序会估算点云采样间距。
3. 从俯视图看边缘三角形，再从侧面检查有没有突然冒出的尖峰。发现异常时先核对原始点的高度。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 等高线采样间距 | Contour spacing along curve | 数值 | 首次 5 m | 大于 0 | 按模型单位输入，后续记住上次间距。它控制沿线取点密度，不改变等高线的高差。 |

**输出**：合并邻近采样点，再按平面位置做 Delaunay 三角剖分，生成带高程的地形网格。

**备注**：俯视图里至少要有三个位置不同且不在同一直线上的点。点云最多取样 10 万点，总采样上限为 100 万点。数据过密时增大间距或分区处理。
