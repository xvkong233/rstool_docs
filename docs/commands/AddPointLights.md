# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="AddPointLights：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/AddPointLights_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> AddPointLights

> 模块：GH组件 / Light

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据输入点批量向 Rhino 文档添加点光源。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Light 分组拖入此组件。
2. 把灯光位置点接入 LocationPt。
3. 先保持 Run=False 检查 Preview，再从 False 切到 True，在活动 Rhino 文档中创建一批灯光。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Run | Run | 布尔 | False |  | 预览位置。由 False 切至 True，在当前文档创建一次。 |
| LocationPt | LocationPt | 点列表 |  |  | 点光源位置点 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Preview | P | 点列表 | 点光源的位置 |
