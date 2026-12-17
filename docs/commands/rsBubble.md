# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBubble：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/61e7a341-cca2-5d90-a8e5-de571f99b18c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/61e7a341-cca2-5d90-a8e5-de571f99b18c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBubble · 起泡泡

> 模块：物理模拟 / 找形与松弛

[← 返回命令目录](/commands/)

**功能**：固定裸边，让曲面或网格鼓起，默认另建结果网格并保留原件。

**调用**：在 Rhino 命令行输入 `rsBubble`（命令行交互）

**交互流程**：

1. 选择带裸边的曲面或网格。曲面需要先指定转网格时的最大边长。
2. 输入目标高度，在同一个提示里检查「输出」方式。选择替换会把原曲面换成网格。
3. 输入弹力，确认生成结果。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 转网格精度 | Maximum edge length | 长度 |  |  | 只在输入曲面时出现，按模型单位指定最大边长。 |
| 目标高度 | Target height | 长度 |  | ≥ 0 | 初始高度为 1 米，按当前文档单位换算。之后沿用上次高度。 |
| 弹力 | stiffness | double | 50 | 0 – 10000 | 首次使用时为 50。 |
| 输出 | Output | 选项 | 新建网格 | 新建 / 替换 | 替换前请确认不再需要原件。 |

**备注**：希望保留原来的曲面参数时，使用默认的新建方式。
