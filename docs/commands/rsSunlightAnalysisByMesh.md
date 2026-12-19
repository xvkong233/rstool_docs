# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSunlightAnalysisByMesh：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/6f50ed7e-dd21-5b5c-952a-7883648aaa60.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/6f50ed7e-dd21-5b5c-952a-7883648aaa60.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSunlightAnalysisByMesh · 三维网格日照分析

> [rsMenu](./rsMenu) → **分析** → 三维网格日照分析

[← 返回命令目录](/commands/)

**功能**：直接在立面、坡屋面或异形表皮上查看日照时数。用已有网格决定在哪里采样。

**调用**：在 Rhino 命令行输入 `rsSunlightAnalysisByMesh`（打开设置窗口）

## 界面怎么用

先选分析网格，再加遮挡物。墙面采样太稀时，在 Rhino 细分网格后重新选择。

<ClientShot command file="rsSunlightAnalysisByMesh-zh.png" alt="rsSunlightAnalysisByMesh · 三维网格日照分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一个或多个分析网格。需要时另选遮挡物，选择遮挡时直接回车可清空。
2. 检查日期、地点、分析时段与间隔。用同一图例范围比较两组方案。
3. 计算预览，检查局部读数与面积统计。需要时显示太阳轨迹，确认后生成结果。

## 效果示例

![rsSunlightAnalysisByMesh · 三维网格日照分析顶点色效果](../assets/rsSunlightAnalysisByMesh/image1.png)
*三维网格日照分析：分析网格按日照时数写入顶点色（紫→粉→黄渐变），右侧 Eto 设置对话框*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 开始时间 | Start hour | 数值 | 8 | 0–23 | 按选定日期计算。 |
| 结束时间 | End hour | 数值 | 16 | 0–24 | 应晚于开始时间。 |
| 采样间隔 | Interval | 数值 | 30 | 1–120 min | 间隔越短，时间采样越密。 |
| 网格采样位置 | Sampling | 选项 | 顶点 | 顶点 / 三角面中心 | 面中心采样不做顶点平滑。 |
| 颜色平滑 | Smoothing | 选项 | 轻度 | 关闭 / 轻度 / 强 | 只调整颜色过渡。 |
| 渐变颜色 | Colours | 选项 | 参考 | 色带列表 | 对照图例读小时数。 |
| 图例上限 | Legend maximum | 数值 | 0 | 0–24 h | 0 为自动。 |
| 面积统计阈值 | Area threshold | 数值 | 2 | 0–24 h | 按所设日照时数统计面积。 |

**输出**：带有日照时数顶点色与分析网格 + 图例

**备注**：修改对象、太阳或采样设置后，要重新计算预览。文末示例中的旧面板仅供对照。
