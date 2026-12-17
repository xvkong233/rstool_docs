# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="FilletMultipleRadii：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FilletsMutipleRadius_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> FilletMultipleRadii

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：使用多个半径依次对曲线转角进行圆角处理。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 按曲线方向在 RadiusList 中安排转角半径。用 0 跳过对应转角，例如 1、0、2 会保留第二处转角的原形。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Curve | C | 曲线 |  |  | 要倒圆角的曲线 |
| RadiusList | RL | 数值列表 |  |  | 各处的圆角半径列表 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| FilletCrv | FC | 曲线 | 倒圆角后的曲线 |
