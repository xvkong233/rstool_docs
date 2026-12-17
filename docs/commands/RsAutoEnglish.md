# <span class="rstool-command-icon rstool-command-icon--heading" title="RsAutoEnglish：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/41711bb6-0d15-5111-b563-34cb64f1124c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/41711bb6-0d15-5111-b563-34cb64f1124c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> RsAutoEnglish · 自动英文命令

> 模块：辅助工具 / 系统工具

[← 返回命令目录](/commands/)

**功能**：后台接管系统输入法：启用后命令行保持英文，文本输入框聚焦时恢复中文（或其他原输入法）；不生成几何

**调用**：在 Rhino 命令行输入 `RsAutoEnglish`（命令行交互）

**交互流程**：

1. 运行命令查看本次输入状态和下次启动设置。
2. 切换启用、切出恢复、输入框切换或自动启动，按 Enter 退出设置。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 智能英文锁定（启用） | Enable | toggle | false | 开/关 | 总开关：命令行保持英文输入 |
| 切出恢复 | RestoreOnDeactivate | toggle | true | 开/关 | 切出 Rhino 时恢复原输入法 |
| 输入框切换 | TextInputFocus | toggle | true | 开/关 | 文本输入框聚焦时恢复原输入法 |
| 自动启动 | Auto start | 选项 |  |  | 决定下次打开 Rhino 时是否自动启用。 |

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116018777167422&bvid=BV1epFezvE4V&cid=35845966752&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 自动英文命令（Auto English）演示教学（B 站）"></iframe>
*RsTool · 自动英文命令（Auto English）演示教学（B 站）*
