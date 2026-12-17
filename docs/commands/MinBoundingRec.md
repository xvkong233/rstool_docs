# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="MinBoundingRec：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/MinBoundingRec_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> MinBoundingRec

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：计算几何对象的最小包围矩形。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 把平面轮廓接到 crv，查看 minRec 给出的旋转包围矩形。对倾斜的轮廓，可先转到世界 XY 比较结果。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| crv | crv | 曲线 |  |  | 待求最小包裹矩形的曲线 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| minRec | minRec | 曲线 | 最小包裹矩形 |
