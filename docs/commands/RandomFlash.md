# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="RandomFlash：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/RandomFlash_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> RandomFlash

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：为对象生成随机闪现动画效果。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 将对象列表接入 Geometry，用 0–1 的滑块控制 timeline。数值越大，越多对象有机会出现在 GeometryOut，每次重算会重新随机抽样。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Geometry | Geometry | 几何列表 |  |  | 闪现动画物体 |
| timeline | timeline | 数值 | 0 |  | 动画时间线，0-1 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| GeometryOut | GeometryOut | 几何列表 | 动画后物件 |
