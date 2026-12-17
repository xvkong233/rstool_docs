# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ExtendCrvOnSrf：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ExtendCrvOnSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ExtendCrvOnSrf

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：沿曲面将曲线端部延伸至曲面边界。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 把位于 Srf 上的曲线接到 Crv。Side 设为 0 延伸起点，1 延伸终点，2 延伸两端。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Crv | Crv | 曲线 |  |  | 待延伸曲线 |
| Srf | Srf | 曲面 |  |  | 参考曲面 |
| Side | Side | 整数 | 2 |  | 延伸侧 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| ExtendedCrv | ExtendedCrv | 曲线 | 延伸后曲线 |
