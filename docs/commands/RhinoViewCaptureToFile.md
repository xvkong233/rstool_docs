# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="RhinoViewCaptureToFile：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/RhinoViewCaptureToFile_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> RhinoViewCaptureToFile

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：批量捕捉 Rhino 已命名视图并保存到文件。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 在 Rhino 中保存一个命名视图，把它的名称接到 NamedViewName，FilePath 填写目标 PNG 或 JPEG 的完整路径。
3. 确认后将 Activate 从 False 切到 True 截图一次。只有需要在拍摄结束后停留在该命名视图时才打开 Stay。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Activate | Activate | 布尔 | False |  | 从 False 切换到 True 截图一次。重算或重开时不会自动保存。 |
| NamedViewName | View | 文本 |  |  | 已命名视图名称 |
| FilePath | Path | 文本 |  |  | 输出文件完整路径（PNG 或 JPEG） |
| Stay | Stay | 布尔 | False |  | 拍摄后将当前视图切换到目标视图 |

已有同名文件时，改用新的路径。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Path | Path | 文本 | 目标路径 |
| Status | Status | 文本 | 预览、已保存或失败原因 |
