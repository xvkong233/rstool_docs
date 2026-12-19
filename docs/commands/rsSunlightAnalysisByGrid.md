# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSunlightAnalysisByGrid：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b378f772-f294-583e-b2b1-37af72470454.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b378f772-f294-583e-b2b1-37af72470454.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSunlightAnalysisByGrid · 日照平面分析

> [rsMenu](./rsMenu) → **分析** → 日照平面分析

[← 返回命令目录](/commands/)

**功能**：在总图上圈出一块庭院，查看每一处在指定时段能晒到多久。适合比较楼栋间距改变前后的日照。

**调用**：在 Rhino 命令行输入 `rsSunlightAnalysisByGrid`（打开设置窗口）

## 界面怎么用

先定遮挡和边框，再设时间。图中 8 点到 16 点，每 30 分钟采样一次。

<ClientShot command file="rsSunlightAnalysisByGrid-zh.png" alt="rsSunlightAnalysisByGrid · 日照平面分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在面板里选周边遮挡物和一条闭合平面边框。按需要调整建议的网格尺寸。
2. 检查日期、地点、分析时段与间隔。用同一图例范围比较两组方案。
3. 计算预览，检查局部读数与面积统计。需要时显示太阳轨迹，确认后生成结果。

## 效果示例

![rsSunlightAnalysisByGrid · 日照平面分析着色网格效果](../assets/rsSunlightAnalysisByGrid/image1.png)
*日照平面分析：着色网格显示各点日照时数（紫→黄渐变 + 图例），右侧为 Eto 设置对话框*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 分析网格尺寸 | Grid size | 数值 | 按边框建议 | > 0 | 首次按边框短边约 1/20 估算。 |
| 开始时间 | Start hour | 数值 | 8 | 0–23 | 按选定日期计算。 |
| 结束时间 | End hour | 数值 | 16 | 0–24 | 应晚于开始时间。 |
| 采样间隔 | Interval | 数值 | 30 | 1–120 min | 间隔越短，时间采样越密。 |
| 输出方式 | Output | 选项 | 分析网格 | 文字 / 分析网格 | 文字模式按标注上限抽取显示。 |
| 文字标注上限 | Label limit | 数值 | 300 | 1–1000 | 只影响文字显示密度。 |
| 颜色平滑 | Smoothing | 选项 | 轻度 | 关闭 / 轻度 / 强 | 只调整颜色过渡。 |
| 渐变颜色 | Colours | 选项 | 参考 | 色带列表 | 对照图例读小时数。 |
| 图例上限 | Legend maximum | 数值 | 0 | 0–24 h | 0 为自动。 |
| 面积统计阈值 | Area threshold | 数值 | 2 | 0–24 h | 按所设日照时数统计面积。 |

**输出**：各网格点的日照时数（文字标注或顶点着色网格 + 图例）

**备注**：修改对象、太阳或采样设置后，要重新计算预览。文末示例中的旧面板仅供对照。
