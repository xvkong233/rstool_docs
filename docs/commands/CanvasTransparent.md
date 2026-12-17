# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CanvasTransparent：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CanvasTrasnprant_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CanvasTransparent

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：调整 Grasshopper 画布背景的透明显示效果。

![CanvasTransparent · Grasshopper 画布背景透明化，透出后方 Rhino 视口](../assets/CanvasTransparent/image1.png)
*CanvasTransparent 将 Grasshopper 画布背景设为透明，使后方 Rhino 视口中的模型直接可见，方便在 GH 编辑组件时实时对照 Rhino 几何*

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 打开 Active，Width 输入 0–1 调节透明区域宽度。比如 0.4 表示宽度比例为 40%。录屏完可将 Active 关掉。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Active | Active | 布尔 | False |  | 是否激活背景透明显示 |
| Width | Width | 数值 | 0.4 |  | 透明区域宽度百分比 |

该组件没有输出端口。
