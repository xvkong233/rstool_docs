# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSurfaceGap：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d5947d96-72ae-49a5-b431-917c19b3b84b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d5947d96-72ae-49a5-b431-917c19b3b84b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSurfaceGap · 曲面留缝

> 模块：几何 / 曲面

[← 返回命令目录](/commands/)

**功能**：把独立单面的边界向内退让，给相邻面板留出接缝。

**调用**：在 Rhino 命令行输入 `rsSurfaceGap`（命令行交互）

**交互流程**：

1. 选择要留缝的独立单面，可多选或选择群组。多重曲面请先准备好需要处理的单面。
2. 输入每张面的单侧退让距离。两张共边的平板各退 3 毫米，接缝就约为 6 毫米。
3. 成功的面会原位替换。查看命令行中的跳过数量和原因，再对失败的窄面减小距离重试。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 单侧退让距离 | Inset distance | 长度 |  |  | 按当前模型单位输入，必须大于文档绝对公差。 |

**备注**：需要保留原尺寸作对照时，请先复制一份。没有可用边界或内缩后没有剩余区域的面会被跳过。
