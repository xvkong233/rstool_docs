# <span class="rstool-command-icon rstool-command-icon--heading" title="rsScreenPin：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7da7e174-817f-5316-a770-013fe66adbfe.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7da7e174-817f-5316-a770-013fe66adbfe.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsScreenPin · 截图浮窗

> [rsMenu](./rsMenu) → **辅助** → 截图浮窗

[← 返回命令目录](/commands/)

**功能**：截取一块参考图，让它悬浮在建模窗口旁。拖动换位置，滚轮调整大小。

**调用**：在 Rhino 命令行输入 `rsScreenPin`（打开设置窗口）

## 界面怎么用

只需要底下的参考图时，勾选截图时自动隐藏 Rhino。

<ClientShot command file="rsScreenPin-zh.png" alt="rsScreenPin · 截图浮窗" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「截屏」，拖出想保留的区域。
2. 拖动浮图，滚轮缩放。右键查看单张图片可用的操作。
3. 结束时可关闭全部悬浮图片。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 交互 | Interaction | text | — | 截屏 / 关闭全部悬浮图片 | 控制面板为按钮操作，无数值参数；浮窗支持拖动、滚轮缩放、右键更多操作 |

**输出**：截取屏幕并生成可拖动/缩放的置顶悬浮图片

**备注**：截图前检查框内有没有不想展示的内容。
