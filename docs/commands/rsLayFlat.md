# <span class="rstool-command-icon rstool-command-icon--heading" title="rsLayFlat：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7937c930-6974-54de-a8f6-ad6aefe49344.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7937c930-6974-54de-a8f6-ad6aefe49344.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsLayFlat · 一键放平

> [rsMenu](./rsMenu) → **变动** → 一键放平

[← 返回命令目录](/commands/)

**功能**：点选零件上打算朝下的面，把零件翻到当前工作平面上。

**调用**：在 Rhino 命令行输入 `rsLayFlat`（命令行交互）

<script setup>
import viewportImage from '../assets/rsLayFlat/example.svg'
</script>

## 操作示意

图中以平底零件为例。工作平面有倾角时，零件也会随它倾斜。

<ClientShot command :image-src="viewportImage" file="rsLayFlat-zh.png" alt="rsLayFlat · 一键放平" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先确认当前视口的工作平面。
2. 点击 Brep、曲面、挤出物、网格或 SubD 上的支撑面，网格要点具体的面。
3. 检查放平方向。曲面会使用点击位置的法线。

## 效果示例

![Rhino Perspective 视口：上方一个倾斜悬空的立方体方块，下方平放在地面的同一方块，中间黑色箭头从上指下示意 rsLayFlat 平放过程](../assets/rsLayFlat/image1.png)
*图 1：rsLayFlat 平放效果。Rhino Perspective 视口（左上角 Perspective 标签，左下/右下角红绿坐标轴）里有两个同一立方体方块：上方一个白色+浅灰两色面的方块在空间倾斜悬空（不是水平姿态），下方是同一个方块已经被按用户指定的目标面自动计算支撑点与面法向后旋转放平——白色顶面水平朝上、灰色前面垂直立在地上、整体端正水平；视口中部有一个黑色箭头由上方指向下方，标示“倾斜→平放”的过程。命令流程为：选择对象上的目标面 → 自动计算支撑点与面法向 → 将对象旋转放平到该面*

**输出**：将对象按指定面放平

**备注**：参照对象、引用对象与图块定义内的几何不可放平。
