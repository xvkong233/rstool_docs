# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWindow：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8448251c-5c80-5064-b38a-9c6f7afbd64e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8448251c-5c80-5064-b38a-9c6f7afbd64e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWindow · 窗（二维／三维）

> [rsMenu](./rsMenu) → **建筑** → 窗（二维／三维）

[← 返回命令目录](/commands/)

::: info 2.0 说明

二维和三维窗统一在此绘制；旧 rsWindow2D 名称不再是独立入口。

[查看 2.0 命令变化与对照](/commands/v2)

:::

**功能**：在墙上连续放置固定窗、平开窗或推拉窗。遇到拱窗、斜顶窗，可以先画出外轮廓，再用轮廓建窗。

**调用**：在 Rhino 命令行输入 `rsWindow`（打开设置窗口）

## 界面怎么用

普通矩形窗用 **沿墙插入**。做拱窗时，切到 **三维 → 轮廓建窗**，再按提示选外框、分格线和墙体。

<ClientShot command file="rsWindow-zh.png" alt="rsWindow · 窗（二维／三维）" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 沿墙插入时，先选窗型和净宽。三维再设窗高、窗台高。
2. 要离转角留出固定距离，选“垛宽”。要让洞口中心对齐轴线上的尺寸，选“距起点”或“距终点”，再选“中心”。
3. 在视口检查预览，单击放置。继续点下一处，完成后按 Esc，已经放好的对象会保留。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | enum | 自动 | 自动 / 二维 / 三维 | 自动识别鼠标附近的墙体；也可固定维度。 |
| 建窗方式 | Method | 选项 | 沿墙插入 | 沿墙插入 / 轮廓建窗 | 沿墙插入适合连续布置，轮廓建窗用立面线控制外形。 |
| 窗型 | Window type | 选项 | 固定窗 | 固定窗 / 平开窗 / 推拉窗 | 平开或推拉时，检查活动扇位置和方向。 |
| 窗宽 | Width | double | 1200 mm | 须满足墙端与洞口净空 | 二维按净宽绘制。 |
| 三维窗高／窗台高 | HeightSill | group | 1500 mm / 900 mm | 须在宿主墙可用高度内 | 常用尺寸按钮同时设置宽与高。 |
| 沿墙定位 | PositionMode | enum | 鼠标 | 鼠标 / 距起点 / 距终点 / 垛宽 | 距起终点按墙轴线量取，可将中心、近边或远边对齐。垛宽量到洞口近边。 |
| 定位距离／墙垛宽 | PositionDistance | group | 1000 mm / 100 mm | 按墙长和洞口净空校验 | 垛宽从鼠标所在外露墙侧最近墙端或净转角量取；曲墙沿墙侧弧长。 |

**输出**：独立参数窗及其墙体洞口。

**备注**：选中已有洞口，可在 Rhino 属性中调整位置。需要居中或等距排列时，先检查预览，再点“应用修改”。移动或删除洞口对象时，墙体会跟着更新。

## 用轮廓建一扇拱窗

1. 在立面上画闭合外框。直线和圆弧分开画也可以，只要能围成闭合轮廓。弧墙上的轮廓平面要平行于墙起终点的弦向。
2. 选“三维 → 轮廓建窗”，点“外框”选线，再点“墙体”选三维墙或闭合实体。
3. 需要左右窄、中间宽的三列玻璃时，把列比例填成 `1 2 1`。有特殊分格时，点“分格线”选与外框共面的窗梃中心线。清除分格线可恢复参数分格。
4. 检查预览，点“生成轮廓窗”。已有窗也能用 [rsEditProfile](./rsEditProfile) 修改轮廓。
