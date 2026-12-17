# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoSegColorToLayer：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/508e0fdc-3203-5bda-9bc3-2059e742325e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/508e0fdc-3203-5bda-9bc3-2059e742325e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoSegColorToLayer · 自动分段着色到图层

> 模块：组织与选择 / 图层

[← 返回命令目录](/commands/)

**功能**：按图层名称匹配中英文关键词，为图层分配语义分割颜色。

**调用**：在 Rhino 命令行输入 `rsAutoSegColorToLayer`（命令行交互）

**交互流程**：

1. 预览原色与目标色，每页最多显示十层。
2. 默认保留非黑色图层。需要重设已有颜色时选「覆盖已设颜色」，复核范围后点「确认应用」。

**备注**：黑色会被当作尚未设色。若有意将图层设为黑色，确认前重点核对。
