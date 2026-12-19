# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomPtsOnObj：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/288f086f-d8f9-5542-a17e-225040498085.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/288f086f-d8f9-5542-a17e-225040498085.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomPtsOnObj · 物体上随机生成点

> [rsMenu](./rsMenu) → **变动** → 物体上随机生成点

[← 返回命令目录](/commands/)

**功能**：在曲线、曲面或网格上撒点，为种植定位、构件摆放或表面采样准备点对象。

**调用**：在 Rhino 命令行输入 `rsRandomPtsOnObj`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRandomPtsOnObj/example.svg'
</script>

## 操作示意

示意图比较完全随机与尽量均匀。需要严格等距时，不宜把随机分布当作等分。

<ClientShot command :image-src="viewportImage" file="rsRandomPtsOnObj-zh.png" alt="rsRandomPtsOnObj · 物体上随机生成点" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选曲线、曲面、多重曲面、网格或 SubD。
2. 在选择阶段切换分布模式，再输入点数。
3. 检查局部疏密，需要更快的预览时减少点数。

## 效果示例

![Rhino Perspective 视口：一个蘑菇/飞碟状物体表面随机分布一串小圆圈点（rsRandomPtsOnObj 效果示例）](../assets/rsRandomPtsOnObj/image1.png)
*图 1：rsRandomPtsOnObj 效果示例。Rhino Perspective 视口（左上角 Perspective 标签，红绿坐标轴在左下/右下角）中是一个蘑菇/飞碟状物体：上半部分是一个带子午线/经纬线分网的大圆角方板（伞面/蒙古包顶），中央开了一个圆形凹洞，下半部分是一个圆柱形底座支撑。物体表面（曲面）上随机分布着大量小圆圈点（每点 = 物体曲面上的一个采样点），点的密度由命令参数（数量/最小间距等）控制。点的位置严格落在输入物体曲面上，但分布是随机的、不会像等距布点那样均匀间隔*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 分布模式 | Distribution | 选项 | 尽量均匀 | 完全随机 / 尽量均匀 | 控制聚集程度。 |
| 随机点数量 | Count | 数值 | 100 | ≥ 1 | 输入要生成的点数。 |

**输出**：在所选几何上创建点对象。

**备注**：尽量均匀模式要比较点之间的距离，点数过多时可减少数量或改用完全随机。
