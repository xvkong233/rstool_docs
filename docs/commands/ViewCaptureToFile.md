# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ViewCaptureToFile：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ViewCaptrueToFile_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ViewCaptureToFile

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：从 Grasshopper 捕捉当前 Rhino 视口并保存到指定路径。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 激活 Rhino 中要截取的视口，设置 FilePath、图片格式和尺寸。需要透明背景时使用 PNG 并开启 PngTrans。
3. 把 On 从 False 切到 True 截图一次；通过 Path 和 Status 确认文件位置和保存结果。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| On | On | 布尔 | False |  | 从 False 切换到 True 截图一次。重算或重开时不会自动保存。 |
| FilePath | FilePath | 文本 |  |  | 截图完整路径，可带匹配的扩展名。不会覆盖已有文件。 |
| ViewportBackgroundColor | ViewportBackgroundColor | 颜色 | RGB(255, 255, 255) |  | Rhino 视窗背景颜色 |
| ImageFormat | ImageFormat | 整数 | 0 | 0 / 1 | 文件格式 · 0 = jpg · 1 = png |
| width | width | 整数 | 1920 |  | 宽度分辨率 |
| height | height | 整数 | 1080 |  | 高度分辨率 |
| PngTrans | PngTransparent | 布尔 | False |  | png格式透明背景 |

已有同名文件时，改用新的路径。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Path | Path | 文本 | 目标路径 |
| Status | Status | 文本 | 预览、已保存或失败原因 |
