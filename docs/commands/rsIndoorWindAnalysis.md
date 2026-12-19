# <span class="rstool-command-icon rstool-command-icon--heading" title="rsIndoorWindAnalysis：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/526bbfd0-c510-52e0-a704-467a4fb097a3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/526bbfd0-c510-52e0-a704-467a4fb097a3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsIndoorWindAnalysis · 室内风环境分析

> [rsMenu](./rsMenu) → **分析** → 室内风环境分析

[← 返回命令目录](/commands/)

**功能**：分析风从哪扇窗进入、能否穿过相邻房间，再看各房间的风速切片和直接室外进风换气次数。

**调用**：在 Rhino 命令行输入 `rsIndoorWindAnalysis`（打开设置窗口）

## 界面怎么用

下图是插件界面测试中的中文面板。把房间内的空气建成实体，门窗用开口面表示。

<ClientShot command file="rsIndoorWindAnalysis-zh.png" alt="rsIndoorWindAnalysis · 室内风环境分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择封闭的房间空气体积。窗门通向室外的开口放在房间外壁上，房间之间的连通口放在两房间共用边界上。按需选择家具或封闭障碍物。
2. 点“检查室内输入”，根据提示修正房间和开口。设置风向、参考风速与体素、输出采样间距。
3. 点“开始室内分析”。查看室内速度切片、各开口的流量和解析覆盖情况。需要看清被墙挡住的切片时勾选“在模型前显示室内切片”。
4. 需要把速度切片留在文件内时点 Bake／写入文档。可以先用“打开示例并分析”了解输入和结果。

## 效果示例

![输入示意。橙线是室外开口，蓝线是两室连通口。右侧箭头只示意空气路径。](../assets/rsIndoorWindAnalysis/example.svg)
*输入示意。橙线是室外开口，蓝线是两室连通口。右侧箭头只示意空气路径。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 风向 | Wind direction | 角度 | 0° | −360° 至 360° | 表示风吹向的方向，0° 朝东，90° 朝北。 |
| 参考风速 | Reference speed | 速度 | 3 m/s | 0.01–100 m/s | 用于设定来流条件。 |
| 目标体素 | Target voxel | 长度 | 0.25 m | 0.02–10 m | 影响求解网格分辨率，以结果显示的实际值为准。 |
| 输出采样间距 | Output spacing | 长度 | 0.25 m | 0.02–10 m | 用于输出速度场采样。 |

**输出**：面板列出房间速度、各开口的流入量和流出量、直接室外进风 ACH，以及流量平衡和覆盖情况。Bake 将当前速度切片写成 Rhino Mesh。

**备注**：直接室外进风 ACH 按室外开口流入量与空气体积计算，房间之间的通量单列。若开口未充分解析，先检查几何及实际体素，再解读数值。“返回我的输入”恢复示例前的选取，示例几何可用 Rhino 撤销移除。建筑外的风场另用 [rsWindAnalysis](/commands/rsWindAnalysis)。
