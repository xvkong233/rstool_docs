# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="PolyCrv to Arc：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PolyCrvtoArc_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> PolyCrv to Arc

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：将多重曲线转换为圆弧或直线段。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 连接待简化的曲线并从文档公差开始试算。调整 Tolerance 和 AngleTolerance 后，叠看原曲线与圆弧、直线拟合结果。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| PolyCrv | PolyCrv | 曲线 |  |  | 多重曲线 |
| Tolerance | Tolerance | 数值 | 文档公差 |  | 公差 |
| AngleTolerance | AngleTolerance | 数值 | 1 |  | 角度公差 |
| MinimumLength | MinimumLength | 数值 | 0 |  | 最小长度 |
| MaximumLength | MaximumLength | 数值 | 0 |  | 最大长度 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| PolyCrv | PolyCrv | 曲线 | 圆弧拟合后曲线 |
