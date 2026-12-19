# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHairSystem：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ad492b7f-c60e-549f-ba3d-99e064df8adb.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ad492b7f-c60e-549f-ba3d-99e064df8adb.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHairSystem · 毛发系统

> [rsMenu](./rsMenu) → **网格** → 毛发系统

[← 返回命令目录](/commands/)

**功能**：沿表面长出地毯短绒、物体绒毛或下垂的长毛。需要继续造型时，可以只生成每根毛发的中心线。

**调用**：在 Rhino 命令行输入 `rsHairSystem`（打开设置窗口）

## 界面怎么用

先选预设，再从上到下调整长度、密度、弯曲和输出。模型尺寸相同时，间距对数量的影响最大。

<ClientShot command file="rsHairSystem-zh.png" alt="rsHairSystem · 毛发系统" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选曲面、多重曲面、网格或 SubD，可以多选。命令按渲染网格面积分布毛根。
2. 先放大间距看毛流，再调倾角、重力和自然弯曲。
3. 检查数量上限，选可渲染毛发或中心线，点「生成」。

## 效果示例

![在平面上生成 780 条中心线，示例毛长设为 0.8 个模型单位。图中用不同颜色区分相邻曲线。](../assets/rsHairSystem/result.png)
*在平面上生成 780 条中心线，示例毛长设为 0.8 个模型单位。图中用不同颜色区分相邻曲线。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 长度 / 间距 / 根部直径 | Length / spacing / root diameter | 数值 | 0.025 / 0.008 / 0.0008 m | 模型单位 | 间距越小越密，根部直径决定粗细。 |
| 尖端粗细 / 长度随机 | Tip size / length variation | 数值 | 12% / 15% | 百分比 | 尖端相对根部越细，轮廓越柔和。 |
| 倾角 / 重力 / 弯曲 | Tilt / gravity / bend | 数值 | 12° / 25% / 12% | 方向和形态 | 下垂方向为世界负 Z。 |
| 长度分段 / 截面边数 | Segments / sides | 数值 | 4 / 4 | 整数 | 生成网格时两项都会增加面数。 |
| 数量上限 | Strand cap | 数值 | 50000 | 1–200000 | 配合间距控制最终数量。 |
| 预览比例 / 随机种子 | Preview / seed | 数值 | 10% / 2026 | 预览设置 | 换种子会改变分布。 |

**输出**：保留原表面，新增成组的毛发网格或中心线。

**备注**：预览只显示一部分。做整片地毯前，先用一小块试毛长和间距。
