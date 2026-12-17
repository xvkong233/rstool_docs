# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="NamedView：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/NamedViewList_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> NamedView

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：读取当前 Rhino 文档中的已命名视图。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 先在 Rhino 文档中保存命名视图，再将 Update 设为 True 并求解。需要固定机位截图时，可从 NamedViewList 选一个名称，接到 RhinoViewCaptureToFile。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Update | Update | 布尔 |  |  | 是否获取已命名视图列表 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| NamedViewList | NamedViewList | 文本列表 | 已命名视图列表 |
