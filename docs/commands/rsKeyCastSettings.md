# <span class="rstool-command-icon rstool-command-icon--heading" title="rsKeyCastSettings：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bd9d6b06-0a7b-5b13-a455-d58a767ddae6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bd9d6b06-0a7b-5b13-a455-d58a767ddae6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsKeyCastSettings · 按键显示设置

> [rsMenu](./rsMenu) → **辅助** → 按键显示设置

[← 返回命令目录](/commands/)

**功能**：调整录屏时按键提示的颜色、透明度、停留时间和显示位置。

**调用**：在 Rhino 命令行输入 `rsKeyCastSettings`（打开设置窗口）

## 界面怎么用

用修饰键颜色区分 Ctrl 和普通字母。设置完再运行 [rsKeyCast](./rsKeyCast) 显示按键。

<ClientShot command file="rsKeyCastSettings-zh.png" alt="rsKeyCastSettings · 按键显示设置" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择背景、文字和修饰键颜色。
2. 调停留时间和位置，应用后检查效果，再点确定。

## 效果示例

![rsKeyCastSettings · 按键显示设置窗口](../assets/rsKeyCastSettings/image1.png)
*按键显示设置：背景颜色 / 文字颜色 / 修饰键颜色 / 背景透明度 / 屏幕停留时间 / 屏幕位置 + 4 个按钮（恢复默认 / 应用 / 确定 / 取消）*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 背景颜色 | BackgroundColor | color | #1C1C1E |  | 浮层背景色 |
| 文字颜色 | TextColor | color | #FFFFFF |  | 按键文字颜色 |
| 修饰键颜色 | ModifierColor | color | #5DBCFF |  | 修饰键（Ctrl/Shift 等）颜色 |
| 背景透明度 | BackgroundOpacity | integer | 86 | 20-100 | 背景不透明度百分比，默认 86 (0.86) |
| 屏幕停留时间 | DisplayDurationSeconds | integer | 6 | 1-30 | 按键提示停留秒数，默认 6 秒 |
| 屏幕位置 | Position | list | 底部居中(BottomCenter) | 左上 / 顶部居中 / 右上 / 左侧居中 / 屏幕居中 / 右侧居中 / 左下 / 底部居中 / 右下 | 浮层位置，默认 底部居中 (index 7) |

**输出**：配置并保存按键显示的外观设置

**备注**：只保存显示设置，不保存输入内容。
