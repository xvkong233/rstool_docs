# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ArcBlend：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ArcBlend_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ArcBlend

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：使用圆弧在曲线之间创建过渡连接。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 组件连接两条曲线的终点。要连接某条曲线的起点，先反转该曲线方向，再调 ratio 查看圆弧过渡。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| CurveA | CurveA | 曲线 |  |  | 第一条曲线 |
| CurveB | CurveB | 曲线 |  |  | 第二条曲线 |
| ratio | ratio | 数值 |  |  | 过渡比例 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| ArcCrv | ArcCrv | 曲线 | 过渡圆弧 |
