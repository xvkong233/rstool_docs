# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBatchViewCapture：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBatchViewCapture · 批量视图捕捉

> 模块：视图出图 / 视图相机

[← 返回命令目录](/commands/)

**功能**：批量导出所有命名视图为 PNG 图片到指定文件夹

**调用**：在 Rhino 命令行输入 `rsBatchViewCapture`（打开设置窗口）

**交互流程**：

1. 先保存好要导出的命名视图，再选择输出文件夹。
2. 检查图片总数、重名自动编号数量和恢复范围，再开始逐张导出 PNG。
3. 停止后已生成的图片会保留，核对完成数量。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 导出文件夹 | ExportFolder | folder | 无 | 任意本地路径 | 对话框选项：文件夹选择器指定全部命名视图 PNG 的输出目录 |

**备注**：结束后会尝试恢复原视图。若提示未完整恢复，请检查当前视角。
