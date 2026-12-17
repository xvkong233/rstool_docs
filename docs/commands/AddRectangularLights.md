# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="AddRectangularLights：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/AddRecLights_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> AddRectangularLights

> 模块：GH组件 / Light

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据输入几何批量向 Rhino 文档添加矩形灯光。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Light 分组拖入此组件。
2. 把有面积的矩形接入 Rectangle。
3. 先保持 Run=False 检查 Preview，再从 False 切到 True，在活动 Rhino 文档中创建一批灯光。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Run | Run | 布尔 | False |  | 预览位置。由 False 切至 True，在当前文档创建一次。 |
| Rectangle | Rectangle | 矩形列表 |  |  | 灯光矩形，面积应大于零 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Preview | P | 矩形列表 | 矩形灯光边界 |
