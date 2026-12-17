# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Helix：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/HelixCrv_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Helix

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：创建螺旋线或弹簧状曲线。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 用 plane 设置螺旋的起点平面和轴向，再设 pitch、turnCount。两端半径相同时得到等径螺旋，改变 radiusEnd 可以收尖或放大。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| plane | plane | 平面 |  |  | 绘制平面 |
| pitch | pitch | 数值 |  |  | 螺距 |
| turnCount | turnCount | 数值 |  |  | 圈数 |
| radiusStart | radiusStart | 数值 |  |  | 起始半径 |
| radiusEnd | radiusEnd | 数值 |  |  | 结尾半径 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| HelixCrv | HelixCrv | 曲线 | 螺旋线 |
