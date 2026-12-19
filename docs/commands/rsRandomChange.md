# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomChange：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/67585763-8501-5acc-87a7-d81f550baafc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/67585763-8501-5acc-87a7-d81f550baafc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomChange · 随机变换

> [rsMenu](./rsMenu) → **变动** → 随机变换

[← 返回命令目录](/commands/)

**功能**：给已摆好的树、座椅或石块增加随机转角和大小变化，位置仍以各自底部中心为基准。

**调用**：在 Rhino 命令行输入 `rsRandomChange`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRandomChange/example.svg'
</script>

## 操作示意

想只改朝向，把最小和最大缩放都填 1。要保留朝向，则把角度范围填 0。

<ClientShot command :image-src="viewportImage" file="rsRandomChange-zh.png" alt="rsRandomChange · 随机变换" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选需要变化的对象，在命令行设角度范围和两个缩放值。
2. 回车后检查个体之间的碰撞和净距。

## 效果示例

![Rhino Perspective 视口：一整片规则立方体方块阵列（约 13×10 个白色小方块等距排列、大小一致），rsRandomChange 操作前的原始状态](../assets/rsRandomChange/image1.png)
*图 1：rsRandomChange 操作前。Rhino Perspective 视口（左上角 Perspective 标签，左下/右下角红绿坐标轴）中是一整片排列整齐的立方体方块阵列：约 13 列 ×10 行共 130 个白色小方块，沿地面网格等距排列，每块大小一致、姿态统一（棱线对齐 XYZ 轴），无任何随机扰动——这是 rsRandomChange 命令的输入参照状态*

![Rhino Perspective 视口：同一方块阵列，每个方块大小不一、姿态各异、位置略有错动，rsRandomChange 操作后的随机旋转+随机缩放效果](../assets/rsRandomChange/image2.png)
*图 2：rsRandomChange 操作后。同一片约 130 个立方体方块阵列，每个方块都被施加了独立的随机旋转角度（基于各物体包围盒下部中心，原地转动）与随机缩放比例（默认 0.8-1.2 之间，保留两位小数）：方块整体大小不一、姿态各异、顶面朝向也各方向不同，部分方块互相错位显得更紧密、部分更稀疏，原本规则呆板的方块阵列被打破，呈现出有机的随机感；就地对每个物体修改并保留历史记录*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 角度范围 | AngleRange | double | 180 | >=0 | 随机旋转角度上限（度），实际旋转 = PI*(angle/180)*rand（lastAngleRangeNum 记忆，默认180） |
| 最小缩放值 | MinimumScale | double | 0.8 | >=0.01 | 随机缩放比例下限（lastMinScaleNum 记忆） |
| 最大缩放值 | MaximumScale | double | 1.2 | >=0.01 | 随机缩放比例上限（lastMaxScaleNum 记忆） |

**输出**：对每件物体分别进行随机旋转和缩放。

**备注**：随机旋转基于各物体包围盒下部中心；缩放保留两位小数。
