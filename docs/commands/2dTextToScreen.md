# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="2dTextToScreen：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/2dTxtToScreen_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> 2dTextToScreen

> 模块：GH组件 / Display

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在 Rhino 视口的屏幕坐标中显示二维文字，适合辅助标注与预览。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Display 分组拖入此组件。
2. 向 Location 输入屏幕像素坐标，调整 Size 和 Color 后在 Rhino 视口查看。可把帧号接到 Text，作为动画录制时的屏幕标注。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Text | T | 文本 |  |  | 视窗显示文字 |
| Location | L | 点 |  |  | 文字坐标，注意是像素坐标 |
| Size | S | 数值 | 12 |  | 字体高度 |
| Color | C | 颜色 | 黑色 |  | 字体颜色 |
| Font | F | 文本 | 可留空 |  | 字体 |

该组件没有输出端口。
