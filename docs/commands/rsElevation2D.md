# <span class="rstool-command-icon rstool-command-icon--heading" title="rsElevation2D：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3f7505de-4da8-57e4-9f85-26b863fac3dc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3f7505de-4da8-57e4-9f85-26b863fac3dc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsElevation2D · 建筑标高

> [rsMenu](./rsMenu) → **建筑** → 建筑标高

[← 返回命令目录](/commands/)

**功能**：给立面或剖面画楼层标高线、文字和层高尺寸。重复楼层可以成组输入，在右侧预览确认顺序后再放进图纸。

**调用**：在 Rhino 命令行输入 `rsElevation2D`（打开设置窗口）

## 界面怎么用

首层和标准层层高不同时，分两组输入。比如首层 4.5 米、上面五层各 3 米，把标准层组排在首层上方，右侧核对总高。

<ClientShot command file="rsElevation2D-zh.png" alt="rsElevation2D · 建筑标高" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择地上或地下楼层，设置室外地坪标高。
2. 输入层高和重复层数，按需填写功能，点添加。修改已有组时选中它，再点更新。
3. 用上移和下移调整顺序。检查右侧预览、地上地下层数和总高度。
4. 点生成，再到 Rhino 视口指定放置标高图的基点。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 室外地坪标高 | OutdoorGroundElevationMeters | double | -0.15 |  | 单位：米，默认 -0.15m |
| 楼层分组(层高) | FloorGroups.HeightMeters | double |  | >0 | 每组楼层高度，由默认设置或用户输入决定 |
| 楼层分组(层数) | FloorGroups.Count | integer |  | ≥1 | 该组楼层重复层数 |
| 地下室分组(层高) | BasementGroups.HeightMeters | double |  | >0 | 地下每层高度，仅当楼层区域选「地下楼层」时生效 |
| 地下室分组(层数) | BasementGroups.Count | integer |  | ≥1 | 地下室层数 |

**输出**：楼层和室外地坪标高线、文字、层高与总高尺寸。

**备注**：后续要做 [建筑面积估算](./rsBuildingArea2D)，可以提前填好层组功能。要从三维模型出平面图，请打开 [标高面板](./rsElevationPanel)。
