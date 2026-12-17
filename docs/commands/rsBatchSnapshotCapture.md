# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBatchSnapshotCapture：右键点击 rsBatchViewCapture 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBatchSnapshotCapture · 批量截图

> 模块：视图出图 / 视图相机

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsBatchViewCapture](./rsBatchViewCapture) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：批量导出所有快照为 PNG 图片到指定文件夹

**调用**：在 Rhino 命令行输入 `rsBatchSnapshotCapture`（打开设置窗口）

**交互流程**：

1. 先保存好要导出的快照，再选择输出文件夹。
2. 检查图片总数、重名自动编号数量和恢复范围，再开始逐张导出 PNG。
3. 停止后已生成的图片会保留，核对完成数量。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 导出文件夹 | ExportFolder | folder | 无 | 任意本地路径 | 对话框选项：文件夹选择器指定全部快照 PNG 的输出目录 |

**备注**：快照可能同时改变视角和模型状态。结束或中断后可能停留在最后恢复的快照，请检查模型。
