# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ChangeGui：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ChangeGui_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ChangeGui

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：修改 Grasshopper 界面的显示设置。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 将颜色样本接到背景、格线、连线和连线阴影端口，再把 switcher 设为 True。切回 False 可退出这组画布配色。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| switcher | switcher | 布尔 |  |  | 是否切换显示 |
| canvas_back | canvas_back | 颜色 | RGB(38, 38, 38) |  | 背景颜色 |
| canvas_grid | canvas_grid | 颜色 | RGB(102, 102, 102) |  | 格线颜色 |
| canvas_wire | canvas_wire | 颜色 | RGB(255, 255, 255) |  | 连线颜色 |
| canvas_shadow | canvas_shadow | 颜色 | RGB(255, 170, 0) |  | 连线阴影颜色 |

该组件没有输出端口。
