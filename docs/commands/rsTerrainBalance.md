# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainBalance：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/77da3c1d-4854-5235-85d9-2bc25e5997a6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/77da3c1d-4854-5235-85d9-2bc25e5997a6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainBalance · 土方平衡

> 模块：地形 / 分析与模拟

[← 返回命令目录](/commands/)

**功能**：比较原始和处理后的两组地形网格，计算挖方、填方和净土方。

**调用**：在 Rhino 命令行输入 `rsTerrainBalance`（打开设置窗口）

**交互流程**：

1. 先选原始地形 Mesh，再选处理后的地形 Mesh，每组选完按 Enter。
2. 可选闭合边界限定范围，或直接按 Enter，按两组地形的共同覆盖区域计算。
3. 看挖填预览，并检查“共同覆盖面积”“覆盖率”“缺失面积”。按需要设置允许净差，判断当前方案的净土方是否在容许范围内。
4. 勾选需要的汇总文字、挖填点阵或点位高差，点“生成”写进 Rhino。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 允许净差 | Net tolerance | 体积 | 1 m³ | 非负数 | 净土方的绝对值小于等于此值时满足容许范围。 |
| 写入内容 | Output options | 复选项 | 汇总文字、挖填点阵 | 汇总 / 点阵 / 点位高差 | 点位高差标在稀疏选取的原始网格顶点处。 |

**输出**：视口挖填预览、体积和覆盖统计，以及所选的 Rhino 文字或点对象。

**备注**：净土方＝挖方－填方。覆盖不足时，体积只代表共同覆盖部分。允许净差用来判断结果，地形本身要在建模时调整。修改地形后应重新比较和生成。

道路设计可参阅 [rsTerrainRoad](./rsTerrainRoad)。
