# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="TweenColor：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TweenColor_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> TweenColor

> 模块：GH组件 / Color

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在两种颜色之间进行线性插值。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Color 分组拖入此组件。
2. 将两种颜色接到 ColorA、ColorB，用 0–1 的滑块调 t。需要一组渐变色时，给 t 输入一列均匀分布的数值。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| ColorA | ColorA | 颜色 | 白色 |  | 颜色A |
| ColorB | ColorB | 颜色 | 橙色 |  | 颜色B |
| t | t | 数值 | 0.5 |  | 过渡值 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| ColorOut | ColorOut | 颜色 | 过渡颜色 |
