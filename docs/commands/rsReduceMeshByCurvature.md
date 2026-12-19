# <span class="rstool-command-icon rstool-command-icon--heading" title="rsReduceMeshByCurvature：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/dfa12005-83bd-506a-a23f-754683441517.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/dfa12005-83bd-506a-a23f-754683441517.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsReduceMeshByCurvature · 按曲率减网格面

> [rsMenu](./rsMenu) → **网格** → 按曲率减网格面

[← 返回命令目录](/commands/)

**功能**：地形起伏大、面数又多时，可以让平缓处少用几块面，把更多细节留给山脊、坡脚和转折。

**调用**：在 Rhino 命令行输入 `rsReduceMeshByCurvature`（打开设置窗口）

## 界面怎么用

先拖动精度滑块看轮廓，再到下方细调边长和边缘保护。多选时共用同一套参数，每张网格单独计算。

<ClientShot command file="rsReduceMeshByCurvature-zh.png" alt="rsReduceMeshByCurvature · 按曲率减网格面" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张或多张网格，先用「均衡」预览。
2. 比较面数和轮廓。平地仍然太密就增大最大边长，山脊太钝就减小最小边长或曲率角。
3. 需要接缝的地方保护裸边，确认隐藏选项后点「确认生成」。

## 效果示例

![这张起伏网格的最小、最大边长设为 0.15 和 0.72，三角面从 1,536 个减到 400 个。观察平缓处和山脊处的疏密差别。](../assets/rsReduceMeshByCurvature/result.png)
*这张起伏网格的最小、最大边长设为 0.15 和 0.72，三角面从 1,536 个减到 400 个。观察平缓处和山脊处的疏密差别。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 精度 | Detail | 数值 | 55 | 0–100 | 越往右越精细。 |
| 预设 | Preset | 选项 | 均衡 | 保守、均衡、强力、自定义 | 先比较不同预设，再改具体数值。 |
| 最小 / 最大边长 | Min / max length | 数值 | 按网格估算 | 模型单位 | 初始约为平均边长的 0.65 和 2.5 倍。 |
| 曲率角 / 曲率偏置 | Angle / bias | 数值 | 25° / 1.25 | 自适应 | 减小角度或偏置可保留更多细节。 |
| 迭代次数 | Iterations | 数值 | 8 | 整次 | 只调这一项无法指定最终面数。 |

**输出**：每个输入单独生成减面结果，默认隐藏原件。

**备注**：精度滑块不代表保留面数的百分比。最终面数还取决于形状、边长和需要保护的边。
