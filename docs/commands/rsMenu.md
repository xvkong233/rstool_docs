# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMenu：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/714a47c9-021f-5946-baaa-f92633f574f7.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/714a47c9-021f-5946-baaa-f92633f574f7.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMenu · RSTool菜单

> 模块：辅助工具 / 系统工具

[← 返回命令目录](/commands/)

**功能**：在当前视口打开快捷菜单，按分类浏览，或直接搜索并执行命令。

![rsMenu 浅色（DARK 按钮）](../assets/rsMenu/light.png)
*浅色主题：右上角 DARK 按钮，点击切到深色*

![rsMenu 深色（LIGHT 按钮）](../assets/rsMenu/dark.png)
*深色主题：右上角 LIGHT 按钮，点击切回浅色*

**调用**：在 Rhino 命令行输入 `rsMenu`（打开设置窗口）

**交互流程**：

1. 在搜索框输入命令名或关键词，用上下方向键选择结果，按 Enter 执行。
2. 有搜索词时按 Esc 先清空，再按一次退出。重新运行命令也能关闭菜单。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 主题 | Theme | toggle | 浅色 | 浅色 / 深色 | 悬浮菜单右上角 DARK/LIGHT 按钮切换，即时重绘整面板 |

**备注**：搜索时鼠标经过分类不会打断键盘选择。使用中文输入法时，先完成候选词输入，再选择命令。
