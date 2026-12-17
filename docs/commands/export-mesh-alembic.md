# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Export Mesh Alembic：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ExportMeshAlembic_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Export Mesh Alembic

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：把网格序列或 Grasshopper 逐帧求解得到的网格写入 Alembic（.abc），支持各帧网格拓扑变化。

![Export Mesh Alembic 运算器在 Grasshopper 画布上的图标与提示（含运行告警状态）](../assets/ExportMeshAlembic/image1.jpg)
*Grasshopper 画布上的早期 Mesh ABC 界面。当前版已展开输入端口名称，并加入时间轴及滑块播放端口。*

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 已有网格帧列表时，按播放顺序接到 Frames，填写 File Path 并设置 Frame Rate。把 Export 从 False 切到 True 启动一次导出。
3. 要边算边导出时，直连 ABC Timeline 的 Frame 或 Fraction 到本组件的 Frame，用同一个时间轴驱动建模链，将网格结果接到 Frames。然后在时间轴右键选「播放并导出 ABC」。也可以直连一个数字滑块，从 Mesh ABC 的右键菜单启动。
4. 通过 Progress 和 Frames Written 查看进度。导出完成后，从 Success 和 Message 确认结果，并从 File Path 获取实际文件位置。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Frames | Frames | 网格列表 | 可留空 |  | 列表导出时每个网格是一帧。播放导出时，当前求解的全部网格组成一帧。 |
| File Path | File Path | 文本 |  |  | 目标 .abc 路径；相对路径以已保存的 GH 文件目录为基准。 |
| Export | Export | 布尔 | False |  | 列表模式中，False→True 时启动一次导出。 |
| Cancel | Cancel | 布尔 | False |  | 取消正在执行的导出并清理临时文件。 |
| Frame Rate | Frame Rate | 数值 | 30 | > 0 | 列表和滑块导出的帧率，单位为帧／秒。接 ABC Timeline 时使用时间轴的帧率。 |
| Start Frame | Start Frame | 整数 | 0 |  | 列表和滑块导出的起始帧。接 ABC Timeline 时采用时间轴的 Start。 |
| Up Axis | Up Axis | 整数 | 0 | 0 / 1 | 0 保持 Rhino Z-Up；1 绕 X 轴旋转为 Y-Up。 |
| Scale | Scale | 数值 | 按单位换算为厘米 |  | 留空时按 Rhino 模型单位换算为厘米（米 ×100，毫米 ×0.1）。输入数值时直接使用该坐标倍率。 |
| Overwrite | Overwrite | 布尔 | False |  | 允许原子替换已有目标文件。 |
| Object Name | Object Name | 文本 | MeshAnimation |  | Alembic 内部网格名称，非法字符会自动替换。 |
| Frame | Frame | 数值 | 可留空 |  | 直连 ABC Timeline 的 Frame 或 Fraction，或单个数字滑块。 |
| End Frame | End Frame | 整数 | 可留空 |  | 滑块播放的最后一帧，包含该帧。 |
| Slider Range | Slider Range | 区间 | 滑块全范围 |  | 指定滑块的播放区间。留空则使用滑块全范围。 |

接上 [ABC Timeline](./abc-timeline) 后，时间轴接管起止帧、帧率和播放控制，相关输入如果未连线会隐藏。已有连线保留。旧定义中的 FPS 标签会更新为 Frame Rate。文件先写入临时位置，成功后再发布到目标路径。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Success | S | 布尔 | 最近一次导出任务是否成功。 |
| File Path | P | 文本 | 实际使用的绝对输出路径。 |
| Progress | P | 数值 | 当前导出进度，范围 0–1。 |
| Frames Written | F | 整数 | 已经写入临时 Alembic 文件的帧数。 |
| Message | M | 文本 | 中英双语状态、警告或错误信息。 |
