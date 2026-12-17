# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="FontTable：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FontTable_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> FontTable

> 模块：GH组件 / Text

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：读取可用字体列表并区分中文与西文字体。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Text 分组拖入此组件。
2. 开启 Active，把字体列表接到 Panel 中确认本机可用名称，再将选定字体名称接到 Text curve 或 TextDisplay。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Active | Active | 布尔 | True |  | 是否获取所有字体 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| ChineseFont | ChineseFont | 文本列表 | 中文字体 |
| EnglishFont | EnglishFont | 文本列表 | 英文字体 |
