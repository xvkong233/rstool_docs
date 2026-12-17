# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="TextDisplay：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TextDisplay_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> TextDisplay

> 模块：GH组件 / Display

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在 Rhino 视口中显示文字标注。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Display 分组拖入此组件。
2. 用 Plane 定位视口标注，通过 Justification 调整它相对平面原点的对齐位置。只需屏幕固定标注时，可用 2dTextToScreen。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Plane | Plane | 平面列表 |  |  | 文字平面 |
| Text | Text | 文本列表 |  |  | 待创建文字 |
| Size | Size | 数值列表 |  |  | 文字大小 |
| Color | Color | 颜色列表 |  |  | 默认颜色 |
| Font | Font | 文本列表 |  |  | 字体 |
| Justification | J | 整数 | 7 |  | 文字对齐方式 |

该组件没有输出端口。
