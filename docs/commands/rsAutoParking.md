# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoParking：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e2eb2826-28c3-562f-b506-4ab8b1136de8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e2eb2826-28c3-562f-b506-4ab8b1136de8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoParking · 自动停车

> [rsMenu](./rsMenu) → **场地与地形** → 自动停车

[← 返回命令目录](/commands/)

**功能**：给出停车场边界和出入口，试排车位、车道和绿带。比选时除了看车位数，还能检查车能不能从入口开到车位、转弯时会不会碰到障碍。

**调用**：在 Rhino 命令行输入 `rsAutoParking`（打开设置窗口）

## 界面怎么用

先在「布置」排一版，再去「通行」找问题。点下图上方的页签，可以分别看怎么比选方案、单独调整一块区域，以及检查车辆转弯。

<ClientShot command file="rsAutoParking-zh.png" alt="rsAutoParking · 自动停车" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选闭合的场地边界，内部有花坛或柱群时再选避让区。在边界上指定出入口，用两点定车位排布方向，留空时沿世界 X 轴。
2. 选垂直、斜列或鱼骨式，调车位和车道尺寸。预览中灰色是道路，青色是行车轨迹，绿色是绿带，红色提示需要检查的位置。
3. 在「通行」中选中问题，点「试修」。对比修复前后，满意就「采用试修」，否则「恢复预览」。
4. 在「比选」中对照车位数、可达性、问题数和绿化，采用合适的方案。局部不顺时，在「分区」用闭合线圈出该区，调整方向或锁定车排。
5. 在「扫掠」中切换车型，检查入口、转弯和入位。确认后回到布置页生成。

## 效果示例

![车位、车道和绿带的布局示例。操作以本页上方的新版面板为准。](../assets/rsAutoParking/image1.png)
*车位、车道和绿带的布局示例。操作以本页上方的新版面板为准。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 排布方式 | Bay layout | 选项 | 垂直 | 垂直 90°、斜列或鱼骨 45° / 60° | 斜列和鱼骨可选双向，或沿车排正向、反向单行。 |
| 车位宽 × 长／车道宽 | Bay width × length / aisle width | 数值 | 2.5 × 5 / 6 m | 模型单位 | 先留足车道，再比较车位数。 |
| 入口开口半径／转弯半径 | Opening / turn radius | 数值 | 4 / 4 m | 模型单位 | 前者控制入口开口，后者控制转弯。转角加宽默认开启。 |
| 绿带宽度 | Planting strip width | 数值 | 1 m | 可关闭 | 关掉绿带再比选，看看多出多少车位。 |
| 扫掠车型 | Swept path vehicle | 选项 | 按面板选择 | 小型、标准、加长或自定义 | 这里的车身尺寸始终用米，即使模型用毫米。 |

**输出**：生成当前采用的车位布局。需要把车道和行车信息也留在模型里，生成前勾选「同时输出道路与行车信息」。

**备注**：换了排布方向或车型，记得再看一次窄弯和尽端车位。扫掠结果用来检查当前车型的空间需求。
