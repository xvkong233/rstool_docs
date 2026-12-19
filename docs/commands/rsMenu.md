# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMenu：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/714a47c9-021f-5946-baaa-f92633f574f7.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/714a47c9-021f-5946-baaa-f92633f574f7.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMenu · RSTool 快捷菜单

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

**功能**：在 Rhino 里打开 RSTool 快捷菜单，按分类找工具，或输入你想做的事来搜索命令。

**调用**：在 Rhino 命令行输入 `rsMenu`（打开快捷菜单）

## 界面怎么用

想在墙上放门，可以在左边点 **建筑**，再在右边点 **门（二维／三维）**。忘了命令名，搜“门”就能从结果里找。图中是搜索状态，清空搜索词就能回到分类列表。

<ClientShot command file="rsMenu-zh.png" alt="rsMenu · RSTool 快捷菜单" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在 Rhino 输入 rsMenu。左侧滚动找分类，右侧点一行就能启动对应命令。
2. 按 Ctrl+F 搜索，可以输入中文、英文命令名或功能关键词。按 ↑ 和 ↓ 选中结果，按 Enter 运行。
3. 按 Esc 先清空搜索，再按一次关闭菜单。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 分类切换 | Category switching | 选项 |  | 悬停 / 点击 | 鼠标经过分类时经常误切，可以改成点击切换。 |
| 菜单大小 | Menu size | 选项 |  |  | 打开右上角设置，按屏幕大小调整。 |
| 启动时显示 RS 按钮 | Show RS button on startup | 选项 |  | 开 / 关 | 控制随 Rhino 启动显示的 RS 按钮。 |

**备注**：[命令目录](./) 按菜单顺序排列。比如 [rsWall2D](./rsWall2D) 是直接进入二维绘墙的快捷入口，菜单里请找 [rsWall](./rsWall)。

要找某个命令的参数和例图，按这里的分类顺序翻[命令目录](./)。没有单独菜单项的命令可以在 Rhino 命令行直接运行。
