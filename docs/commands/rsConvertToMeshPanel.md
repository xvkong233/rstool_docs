# <span class="rstool-command-icon rstool-command-icon--heading" title="rsConvertToMeshPanel：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/28ca6377-7182-5400-9695-449b2ce6df68.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/28ca6377-7182-5400-9695-449b2ce6df68.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsConvertToMeshPanel · Nurbs单元转Mesh单元

> [rsMenu](./rsMenu) → **表皮** → Nurbs单元转Mesh单元

[← 返回命令目录](/commands/)

**功能**：把曲面嵌板的外圈角点连成轻量网格，适合用同一套分格继续做网格铺装。

**调用**：在 Rhino 命令行输入 `rsConvertToMeshPanel`（命令行交互）

<script setup>
import viewportImage from '../assets/rsConvertToMeshPanel/result.png'
</script>

## 效果对比

沿用 [rsTesselateNurbs](./rsTesselateNurbs) 的 59 块嵌板。右图用颜色区分转换后的 59 个网格，重点看边缘的三角形。

<ClientShot command :image-src="viewportImage" file="rsConvertToMeshPanel-zh.png" alt="rsConvertToMeshPanel · Nurbs单元转Mesh单元" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一个或多个曲面、多重曲面，回车。
2. 查看网格边线。三角和四边轮廓各生成一个面，多于四个角时用三角面组成一个 Ngon。

**输出**：生成成组的网格面板并隐藏输入。

**备注**：只取外圈边的端点。内孔和边线中间的弧度不会完整保留，曲面起伏大的地方先细分再转换。
