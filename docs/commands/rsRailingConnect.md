# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRailingConnect：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d9361d6a-f799-5a7f-9e04-bcd9b6218e34.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d9361d6a-f799-5a7f-9e04-bcd9b6218e34.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRailingConnect · 连接参数扶手

> 模块：建筑 / 建筑构件

[← 返回命令目录](/commands/)

**功能**：将相邻、款式与尺寸一致的参数扶手连接为一件。

**调用**：在 Rhino 命令行输入 `rsRailingConnect`（打开设置窗口）

**交互流程**：

1. 依次选择要连接的至少两件参数扶手。需保留哪件的对象身份，就先选哪件。
2. 按 Enter 打开面板，检查“最大接头间距”，确认后点“连接”。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 最大接头间距 | Maximum joint gap | 选项 |  |  | 只连接间距在允许值内的端点。接头距离过大时先检查端点位置。 |

**输出**：一件连续的参数扶手，接头只生成一根柱，扶手连续。

**备注**：款式、高度、柱距和构件尺寸必须一致。端点超出允许间距时，先调整放置或将间距设为符合设计的值。
