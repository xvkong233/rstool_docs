# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainBalance：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/77da3c1d-4854-5235-85d9-2bc25e5997a6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/77da3c1d-4854-5235-85d9-2bc25e5997a6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainBalance · 土方平衡

> [rsMenu](./rsMenu) → **场地与地形** → 土方平衡

[← 返回命令目录](/commands/)

**功能**：把原地形和设计地形叠在一起，看看哪里要挖、哪里要填，以及挖出来的土够不够回填。

**调用**：在 Rhino 命令行输入 `rsTerrainBalance`（打开设置窗口）

## 界面怎么用

先看覆盖率，再看挖填量。**图中是演示数据**。范围共 1000 平方米，两版地形都覆盖的只有 950 平方米，另外 50 平方米没有参与计算。

<ClientShot command file="rsTerrainBalance-zh.png" alt="rsTerrainBalance · 土方平衡" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先选原地形网格，按 Enter。再选设计后的网格，按 Enter。每组可以选多张。
2. 只算一个地块就选闭合边界。直接按 Enter 跳过时，以两组地形在平面上合起来覆盖的范围为参考。
3. 检查缺失面积。橙色表示挖方，绿色表示填方。确认两版高程基准一致，再读净差和判断结果。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 允许净差 | Net tolerance | 数值 | 1 m³ | 非负 | 净差绝对值在这个范围内就判为平衡。改它只改变判断，不会调整地形。 |
| 结果标注 | Annotations | 选项 | 汇总、标记点开启 | 高度标注可选 | 需要逐点核对高差时再开高度标注。 |

**输出**：只计算两组地形共同覆盖的区域。净差等于挖方减填方，正数表示余土，负数表示缺土。

**备注**：按图中示例，挖方 128 m³、填方 116 m³，余土 12 m³。若允许净差是 1 m³，这一版就超出了允许范围。交换两组网格的选择顺序，挖方和填方也会对调。
