# <span class="rstool-command-icon rstool-command-icon--heading" title="rsViewshedAnalysis：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7b81fc3b-90f2-5d59-a96f-a186de59a0d1.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7b81fc3b-90f2-5d59-a96f-a186de59a0d1.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsViewshedAnalysis · 视野分析

> 模块：分析 / 建筑物理分析

[← 返回命令目录](/commands/)

**功能**：着色网格和包含平均、最佳可见率的图例。默认生成副本，保留输入网格。

![旧版建筑窗口视野分析的网格选取及计算参数](../assets/rsViewshedAnalysis/image1.jpg)
*旧版设置窗口示例。依次选取分析网格、可选遮挡网格和目标网格，再调整最大距离和方向。*

![视野分析结果的目标可见率着色和统计图例](../assets/rsViewshedAnalysis/image2.jpg)
*色彩表示分析区域各处看见目标网格的比例。示例的平均可见率为 9%，最高为 90.9%。*

**调用**：在 Rhino 命令行输入 `rsViewshedAnalysis`（打开设置窗口）

**交互流程**：

1. 命令行输入 rsViewshedAnalysis
2. 在弹出的“建筑窗口视野分析”对话框中点击“选择分析网格”，拾取一个网格作为分析对象
3. 点击“选择遮挡网格”（可选），拾取遮挡物网格；点击“选择目标网格”，拾取一个或多个目标网格
4. 设置 结果平滑 / 结果色带 / 最大距离 / 观察方向 等参数
5. 点击“开始分析”，等待射线并行计算完成
6. 计算目标网格可见率，默认用新的着色网格显示结果，并生成含平均值和最佳值的图例。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 结果平滑 | SmoothingIterations | list | 轻度（1） | 不平滑(0) / 轻度(1) / 中度(3) | 对顶点色结果做邻域平滑的迭代档位 |
| 结果色带 | ColorSchemeIndex | list | 5 | 随系统色带列表（SunlightColorSchemes） | 用于映射可见率到颜色的渐变方案索引 |
| 最大距离 | MaxDistance | double | 0（不限制） | 0 ~ 100000000 | 射线最大距离；0 表示不限距离 |
| 观察方向 | FrontDirectionOnly | toggle | true | 开 / 关 | 仅统计顶点法线朝向一侧的目标（剔除背面） |

**备注**：分析网格自身也参与遮挡计算；目标可见率 = 可见目标面积 / 目标总面积；基于 MeshRay 射线求交并行计算。最大距离为 0 表示不限制。

结果默认写为新的着色网格，保留源几何。若本次要替换源对象，先明确选择替换，并在生成前核对界面显示的对象范围。
