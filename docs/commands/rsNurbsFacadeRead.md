# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsNurbsFacadeRead · 读取NURBS 表皮几何

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：直接用NURBS 表皮做剖切、出图或测量，保留可继续编辑的参数对象。

**调用**：在 Rhino 命令行输入 `rsNurbsFacadeRead`（命令行交互）

<script setup>
import viewportImage from '../assets/rsNurbsFacadeRead/example.svg'
</script>

## 操作示意

示意图以 Section 为例。下方参数表列出了可直接使用的 Rhino 操作。

<ClientShot command :image-src="viewportImage" file="rsNurbsFacadeRead-zh.png" alt="rsNurbsFacadeRead · 读取NURBS 表皮几何" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 从命令行选一种操作。直接按 Enter 使用 Make2D。
2. 选中完整的NURBS 表皮，退出控制点或子对象选择。
3. 按 Rhino 提示完成操作。做 Section 或 Contour 时请在视口交互指定切面。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 出图与边线 | Make2D / DupEdge / DupBorder | 选项 |  |  | 生成二维投影、提取构件边线或开放边界。 |
| 剖切与轮廓 | Section / Contour / Intersect / Silhouette | 选项 |  |  | 用于单个剖面、等距剖切、求交或提取视图轮廓。 |
| 测量 | BoundingBox / Area / Volume | 选项 |  |  | 计算包围盒、面积或体积。量体积前先确认几何封闭。 |

**输出**：直接用NURBS 表皮的实际几何做投影、剖切、相交或测量，保留参数对象。

**备注**：只想提取线稿时，直接用 [Make2D](./rsNurbsFacadeMake2D)、[DupEdge](./rsNurbsFacadeDupEdge) 或 [DupBorder](./rsNurbsFacadeDupBorder)。
