# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ZigzagRamp：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ZigzagRamp_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ZigzagRamp

> 模块：GH组件 / Architecture

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据多重直线或折线路径创建折返坡道。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Architecture 分组拖入此组件。
2. 将至少有两段的开放折线接到 Polyline，按模型单位填写 RampWidth 和 RailHeight。用 Ramp 与 Rail 分开预览坡道和栏杆，先检查转角是否有穿插。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Polyline | Polyline | 曲线 |  |  | 坡道中心折线 |
| RampWidth | RampWidth | 数值 | 2 |  | 坡道宽度 |
| RailHeight | RailHeight | 数值 | 1.1 |  | 栏杆高度 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Ramp | Ramp | Brep | 生成的坡道 |
| Rail | Rail | Brep列表 | 生成的栏杆 |
