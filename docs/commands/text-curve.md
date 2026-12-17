# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Text curve：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TextCurve_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Text curve

> 模块：GH组件 / Curve

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据文字内容与字体创建文字轮廓曲线。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Curve 分组拖入此组件。
2. 设置文字、字体和大小，用 Plane 控制落位与方向。需要标签外框时开启 CrvOn，再用 OffDistance 调整留边。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Plane | Plane | 平面 | 世界 XY 平面 |  | 文字平面 |
| Text | Text | 文本 | RhinoStudio.cn |  | 待创建文字 |
| Font | Font | 文本 | 黑体 |  | 字体 |
| Size | Size | 数值 | 1 |  | 文字大小 |
| CrvOn | CrvOn | 布尔 | False |  | 是否添加外框矩形 |
| OffDistance | OffDistance | 数值 | 0.1 |  | 外框偏移距离 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| TextCurve | TextCurve | 曲线列表 | 文字曲线 |
