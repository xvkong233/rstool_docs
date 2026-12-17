# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="OffsetCrvOnSrfThroughPt：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/OffsetCrvOnSrfThoughtPt_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> OffsetCrvOnSrfThroughPt

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在曲面上偏移曲线，并使结果经过指定点。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 在 Srf 上用 Crv 设起始线，再用 Pt 指定偏移线要经过的位置。Pt 离开曲面时，组件使用 Pt 在曲面上的最近点。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Crv | Crv | 曲线 |  |  | 待偏移的曲线 |
| Pt | Pt | 点 |  |  | 偏移曲线需经过的点 |
| Srf | Srf | 曲面 |  |  | 参考曲面 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| OffsetCrv | OffsetCrv | 曲线 | 偏移后曲线 |
