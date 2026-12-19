# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBuildingArea2D：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f416aa75-c218-5728-8db0-0abdaa1f1522.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f416aa75-c218-5728-8db0-0abdaa1f1522.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBuildingArea2D · 建筑面积

> [rsMenu](./rsMenu) → **建筑** → 建筑面积

[← 返回命令目录](/commands/)

**功能**：根据标高和建筑体量逐层估算面积。可以先看各层结果，再把轮廓、标签和面积表放进 Rhino，或导出 Excel 表格。

**调用**：在 Rhino 命令行输入 `rsBuildingArea2D`（打开设置窗口）

## 界面怎么用

左边从上到下选模型、设算法、开始计算，右边看逐层结果。第一次使用，先用 [rsElevation2D](./rsElevation2D) 做好标高群组，再试 **几何估算模式**。

<ClientShot command file="rsBuildingArea2D-zh.png" alt="rsBuildingArea2D · 建筑面积" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点“选择标高群组”，确认自然层数量和顶层边界。再点“选择建筑主体”，选中参与计算的模型。
2. 需要扣除的体量通过“选择扣减物体”单独指定。选择计算模式，按需要设置洞口和小缝修复。
3. 点“开始计算”，检查右边各层结果。遇到缺层或异常面积，先检查标高、切面和模型是否闭合。
4. 勾选需要的输出，点“生成到 Rhino”，或点“导出 XLSX”。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 几何估算模式 | Geometric estimate | 选项 |  |  | 按楼层标高取轮廓，适合快速比较方案。这个模式不计算计容倍数和计容面积。 |
| 整层计容估算 | Whole-floor FAR estimate | 选项 |  |  | 适合规则楼层。根据层高和所选城市规则估算整层的计容面积。 |
| 精细模式 | Detailed | 选项 |  | 1.20 m / 2.10 m | 按关键高度的截面区分不同净高区域，适合检查斜屋顶下的空间。 |
| 扣除内部洞口 | Deduct interior holes | 选项 |  | 开 / 关 | 结合输出轮廓复核中庭等内洞是否扣除。 |
| 最大修复缝隙 | Max repair gap | 长度 |  | 米 | 断线修复只用来处理小缝。遇到大缺口，先修模型。 |

**输出**：可选轮廓、面积面、面积标签和 Rhino 面积表，也可以单独导出 XLSX。

**备注**：**结果用于方案阶段的几何估算和人工复核。** 正式报审、测绘和计容核算请另行核实。

如果某一层的结果明显偏大，先看本层提取的外轮廓，再检查中庭洞口是否扣除。需要核对分组时，回到 [rsElevation2D](./rsElevation2D) 看层高和重复层数。
