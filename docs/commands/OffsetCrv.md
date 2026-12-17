# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="OffsetCrv：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/OfsetCrvs_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> OffsetCrv

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在指定平面上偏移曲线。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 让 plane 与输入曲线所在平面一致，调整 distance。要把开放曲线做成带状轮廓，可以开启 bothside，并给 cap 设直线或相切端头。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| crvs | crvs | 曲线 |  |  | 待偏移曲线 |
| plane | plane | 平面 | 世界 XY 平面 |  | 偏移平面 |
| distance | distance | 数值 | 1 |  | 偏移距离 |
| bothside | bothside | 布尔 | False |  | 两侧偏移 |
| cap | cap | 整数 | 0 |  | 加盖类型 · 0 = None · 1 = Linear · 2 = Tangency |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| offsetcrvs | offsetcrvs | 曲线列表 | 偏移后曲线 |
