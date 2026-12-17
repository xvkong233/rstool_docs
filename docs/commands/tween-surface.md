# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Tween Surface：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TweenSrf_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Tween Surface

> 模块：GH组件 / Surface

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：通过对应采样点插值，在两张曲面之间重建 NURBS 过渡曲面。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Surface 分组拖入此组件。
2. 连接两张曲面，用 t 调节过渡位置。先用低 U Count、V Count 预览，再调整采样并通过 Lines 看两张曲面的对应关系。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Surface A | A | 曲面 |  |  | 起始曲面，对应 t = 0。 |
| Surface B | B | 曲面 |  |  | 结束曲面，对应 t = 1。自动与曲面 A 对齐 UV 方向。 |
| U Count | U | 整数 | 10 |  | U 方向采样分段数 |
| V Count | V | 整数 | 10 |  | V 方向采样分段数 |
| t | T | 数值 | 0.5 |  | 插值位置。0 为曲面 A，1 为曲面 B，超出区间时外推。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Tween Surface | S | Brep | 由插值网格点重建的 NURBS 曲面。 |
| Lines | L | 直线列表 | 连接两曲面对应采样点的直线。 |
| Points | P | 点列表 | 插值网格点，先沿 U 方向排列。 |
