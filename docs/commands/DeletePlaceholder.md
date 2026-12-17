# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="DeletePlaceholder：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/DeletePlaceholder_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> DeletePlaceholder

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：预览并确认是否移除当前 Grasshopper 文档中缺失插件的占位组件。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 点击组件按钮查看当前文档中的占位组件，选择要移除的条目并确认。Delete 输入为 True 时在组件上显示提示。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Delete | Delete | 布尔 | False |  | 仅提醒。右键选择占位组件并确认移除。不会随重算删除。 |

该组件没有输出端口。
