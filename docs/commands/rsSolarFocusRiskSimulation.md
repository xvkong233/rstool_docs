# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSolarFocusRiskSimulation：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8c7d956d-6c68-5937-8ab8-0733bed674d3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8c7d956d-6c68-5937-8ab8-0733bed674d3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSolarFocusRiskSimulation · 泛光聚光分析

> [rsMenu](./rsMenu) → **分析** → 泛光聚光分析

[← 返回命令目录](/commands/)

**功能**：检查弧形幕墙的反射光容易集中在哪些位置。把幕墙设为反射源，把广场或对面立面设为接收面。

**调用**：在 Rhino 命令行输入 `rsSolarFocusRiskSimulation`（打开设置窗口）

## 界面怎么用

先选两类网格才会打开设置。核对太阳信息，选择要比较的累计量。

<ClientShot command file="rsSolarFocusRiskSimulation-zh.png" alt="rsSolarFocusRiskSimulation · 泛光聚光分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一个反射源网格，再选一个或多个接收网格。曲面请先转成网格。
2. 设置输出类型、采样间隔、海拔和大气清晰度，检查日期、地点及时区。
3. 先生成分析副本。比较不同幕墙形状时，保持接收网格和太阳设置一致。

## 效果示例

![原理示意。左边弧面反射光线，右边直墙接收，橙色点示意集中区域。](../assets/rsSolarFocusRiskSimulation/example.svg)
*原理示意。左边弧面反射光线，右边直墙接收，橙色点示意集中区域。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 输出类型 | OutputMode | list | HeatDensity | HeatDensity / ReflectionTime | 累计热量密度 / 炫光（反射）时间 |
| 时间步长 | StepMinutes | integer | 10 | 1 – 120 | 太阳轨迹采样间隔（分钟）；静态默认 _lastStepMinutes=10 |
| 站点海拔 | SiteAltitudeMeters | double | 0 | -500 – 9000 (米)，增量 10 | 用于大气衰减计算 |
| 大气清晰度 | AtmosphericClearness | double | 1.0 | 0.5 – 1.5，增量 0.05 | 预设：普通城市 0.90 / 晴朗郊野 1.05 / 高原晴空 1.20；可自定义 |
| 结果平滑 | SmoothingIterations | list | Light | NoSmooth=0 / Light=1 / Medium=3 | 网格结果平滑强度 |
| 渐变颜色 | ColorSchemeIndex | list | 5 | SunlightColorSchemes 方案列表 | 共享日照配色方案，默认取索引 5 |

**输出**：反映聚光热风险或炫光时间的顶点着色网格 + 图例

**备注**：依赖文档 Sun 与日期；逐时刻追踪镜面反射累积结果。

结果默认写为新的着色网格，保留源几何。若本次要替换源对象，先明确选择替换，并在生成前核对界面显示的对象范围。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116673625529139&bvid=BV1FwVd64Err&cid=38766511757&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 泛光聚光分析（Solar Focus Risk Simulation）演示教学（B 站）"></iframe>
*RsTool · 泛光聚光分析（Solar Focus Risk Simulation）演示教学（B 站）*
