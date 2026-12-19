# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSectionSweep：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/49664d77-bc95-57a2-a800-21d845e4d018.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/49664d77-bc95-57a2-a800-21d845e4d018.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSectionSweep · 剖面扫掠

> [rsMenu](./rsMenu) → **曲面** → 剖面扫掠

[← 返回命令目录](/commands/)

**功能**：沿一条或多条路径扫出同一个断面，适合做压顶、檐口、排水槽。断面偏到哪边、转弯时怎么摆，都能在窗口里调整。

**调用**：在 Rhino 命令行输入 `rsSectionSweep`（打开设置窗口）

## 界面怎么用

图中可对比「对齐曲面」和「Top 走向」。前者跟随参考面的朝向，后者用世界 Z 轴定向。

<ClientShot command file="rsSectionSweep-zh.png" alt="rsSectionSweep · 剖面扫掠" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先在世界 XY 平面画断面。在面板里依次选轨迹线、断面线，再点断面上准备落到轨迹线的参考点。
2. 要沿屋面转动时选「对齐曲面」并拾取参考面。做保持直立的排水槽可先试「Top 走向」。
3. 在弯道处检查断面方向，必要时旋转或镜像。窗口开着时可以编辑源曲线，确认预览后点「生成」。

## 效果示例

![实算示例。左边是一条有高差的轨迹和槽形断面，右边是用 Top 走向扫出的连续槽体。](../assets/rsSectionSweep/result.png)
*实算示例。左边是一条有高差的轨迹和槽形断面，右边是用 Top 走向扫出的连续槽体。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 放样类型 | Sweep mode | 选项 | 对齐曲面 | 自由扭转、Top 走向、对齐曲面 | 自由扭转随轨迹变化。其余两种分别按世界上方或参考面定向。 |
| 采样间距 | Sample spacing | 数值 | 0.5 m | 0.001–100000 m | 只在对齐曲面时生效，始终按米填。单条轨迹超过十万段时增大间距。 |
| 断面旋转／镜像 | Rotation / mirror | 选项 | 0°，不镜像 | 0° / 90° / 180° / 270° | 先旋转再镜像，观察不对称断面的开口方向。 |

**输出**：每条轨迹分别扫掠所选断面，生成新的曲面，原线保留。

**备注**：若整条构件都偏在一侧，先检查断面参考点。只有局部拐弯跟不上时，再缩小对齐曲面的采样间距。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=114982666638055&bvid=BV1hJtAz5EVE&cid=31530746116&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool截面扫略来了~单轨从未如此轻松"></iframe>
*RsTool截面扫略来了~单轨从未如此轻松*
