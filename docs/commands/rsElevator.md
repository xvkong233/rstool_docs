# <span class="rstool-command-icon rstool-command-icon--heading" title="rsElevator：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4dec889c-c7c5-57e6-bb0c-bff0dc6044c3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4dec889c-c7c5-57e6-bb0c-bff0dc6044c3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsElevator · 电梯（二维／三维）

> [rsMenu](./rsMenu) → **建筑** → 电梯（二维／三维）

[← 返回命令目录](/commands/)

::: info 2.0 说明

二维和三维电梯统一在此绘制，原 rsElevator2D 不再独立调用。

[查看 2.0 命令变化与对照](/commands/v2)

:::

**功能**：沿墙放置电梯。二维显示平面符号，三维生成轿厢、门框和双扇门，墙上的门洞会随电梯一起移动。

**调用**：在 Rhino 命令行输入 `rsElevator`（打开设置窗口）

## 界面怎么用

先定门宽，再检查轿厢宽度和进深。转角附近即使门洞放得下，也要给轿厢留够空间。

<ClientShot command file="rsElevator-zh.png" alt="rsElevator · 电梯（二维／三维）" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 保留自动识别，或指定二维、三维。选门宽，再选轿厢宽深预设。三维还需检查门洞高和轿厢高。
2. 要离转角留出固定距离，选“垛宽”。要让洞口中心对齐轴线上的尺寸，选“距起点”或“距终点”，再选“中心”。
3. 把鼠标移到希望放轿厢的墙侧。方向反了就勾选“反转鼠标轿厢侧”。
4. 在视口检查预览，单击放置。继续点下一处，完成后按 Esc，已经放好的对象会保留。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | enum | 自动 | 自动 / 二维 / 三维 | 自动识别鼠标附近的墙体；也可固定维度。 |
| 沿墙定位 | PositionMode | enum | 鼠标 | 鼠标 / 距起点 / 距终点 / 垛宽 | 距起终点按墙轴线量取，可将中心、近边或远边对齐。垛宽量到洞口近边。 |
| 定位距离／墙垛宽 | PositionDistance | group | 1000 mm / 100 mm | 按墙长和洞口净空校验 | 垛宽从鼠标所在外露墙侧最近墙端或净转角量取；曲墙沿墙侧弧长。 |
| 轿厢宽／深／高 | Cabin | group | 1600 / 1600 / 2500 mm | 须满足完整轿厢占宽和净空 | 宽深在二维与三维共用；高度用于三维。 |
| 门洞宽／高 | DoorOpening | group | 900 / 2100 mm | 须与轿厢和宿主墙相容 | 实际墙洞按门洞净尺寸切割。 |
| 轿厢侧向 | CabinSide | bool | 按鼠标墙侧 | 可反转 | 交互底标高采用鼠标所在视口的当前工作平面。 |

**输出**：独立参数二维／三维电梯及宿主开口。

**备注**：垛宽量到门洞边。靠近墙端放不下时，先把电梯往墙中间挪，再检查轿厢宽度。移动三维电梯后，原墙和新墙的开口都会更新。
