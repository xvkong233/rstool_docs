# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="FilterTextAndNumbers：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FilterTextAndNumbers_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> FilterTextAndNumbers

> 模块：GH组件 / Text

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：按原有规则将有独立数字的文本分类，同时提取按顺序排列的数字字符串。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Text 分组拖入此组件。
2. 将文本接到 Text，用 Values 提取数值文本。例如输入 A-12.5 / B=2e3，Values 会依次给出 −12.5 和 2e3 的文本。需要算数时再转换为数值。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Text | Text | 文本 |  |  | 保留旧的整行分类，Values 端口另提取数值文本。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Text | Text | 文本 | 不含旧规则所识别的独立数字时，返回整段输入。 |
| Number | Number | 文本 | 有符合旧规则的独立数字时，返回整段输入。 |
| Values | Values | 文本列表 | 按顺序提取的数值文本，含小数、符号和科学计数法 |
