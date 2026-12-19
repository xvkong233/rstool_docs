# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSpaceTruss：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/56c85556-c5ac-5f07-9ee7-85f3c15904be.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/56c85556-c5ac-5f07-9ee7-85f3c15904be.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSpaceTruss · 双层网架

> [rsMenu](./rsMenu) → **建筑** → 双层网架

[← 返回命令目录](/commands/)

**功能**：沿 Mesh 的网格生成单层或双层网架。单层可以换圆管、方管，双层可以分别选择上下弦节点。

**调用**：在 Rhino 命令行输入 `rsSpaceTruss`（打开设置窗口）

## 界面怎么用

从一张网格开始。图中选的是双层网架，先看两层相隔多远，再分别调整上下节点。切到单层后，可以改用方管。

<ClientShot command file="rsSpaceTruss-zh.png" alt="rsSpaceTruss · 双层网架" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点选取网格，选择网架的基础 Mesh。
2. 单层先选圆管或方管。双层先选连接方式，再调层间偏移和上下节点。
3. 按面板单位设置杆件和节点尺寸。检查预览中的杆件数量、节点位置和相邻构件是否挤在一起。
4. 决定是否分别合并杆件和节点，再点应用。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 结构类型 | Structure | 设置 | 双层 | 单层 / 双层 | 决定可见的构件和节点选项。 |
| 双层模式 | Double layer mode | 设置 | 对应节点连接 | 对应节点 / 面斜杆 + Dual 上弦 | 比较两种上弦布置。 |
| 单层杆件 | Single-layer member | 设置 | 圆管 | 圆管 / 方管 | 选择方管后可单独设置宽、高。 |
| 方管节点 | Square tube node | 设置 | 球形 | 球形、圆柱、箱形、放射肋板、双盖板 | 根据节点类型调整板件尺寸。 |
| 间隙／偏移 | Gap / offset | 设置 | 0 / 1 m | 按面板单位 | 检查两层之间的距离和方向。 |
| 管半径／节点半径 | Pipe / node radius | 设置 | 0.03 / 0.08 m | 正值 | 半径按模型单位显示。 |
| 下层 A／上层 B | Lower A / upper B | 设置 | 球形 | 球形、多向套筒、多面体、空间肋板 | 按类型补充套筒、中心体或肋板尺寸。 |
| 杆件与节点分别合并 | Join members and nodes separately | 设置 | 开启 | 开 / 关 | 两类分别处理，取消后可逐件编辑。 |

**输出**：基于基础 Mesh 生成单层 / 双层空间网架（杆件与节点）

**备注**：想看清新节点的构造，可以先在一小块网格上对比几种样式，确定尺寸后再换成完整屋面。
