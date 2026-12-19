# <span class="rstool-command-icon rstool-command-icon--heading" title="rsKeyCast：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bd9d6b06-0a7b-5b13-a455-d58a767ddae6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bd9d6b06-0a7b-5b13-a455-d58a767ddae6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsKeyCast · 按键显示

> [rsMenu](./rsMenu) → **辅助** → 按键显示

[← 返回命令目录](/commands/)

**功能**：录制教程时，把快捷键显示在屏幕上。输入私密内容前请先暂停。

**调用**：在 Rhino 命令行输入 `rsKeyCast`（命令行交互）

<script setup>
import viewportImage from '../assets/rsKeyCast/example.svg'
</script>

## 操作示意

下图示意普通按键与暂停组合键。浮层外观在 [rsKeyCastSettings](./rsKeyCastSettings) 里改。

<ClientShot command :image-src="viewportImage" file="rsKeyCast-zh.png" alt="rsKeyCast · 按键显示" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令开启按键显示，试按一个常用快捷键。
2. 按 Ctrl + Alt + P 暂停或恢复。再次运行命令停止显示。

## 效果示例

![rsKeyCast · 按键显示浮层效果](../assets/rsKeyCast/image1.png)
*按键显示：当前按下的 Ctrl、Alt、P、D、W 等组合键实时显示在屏幕浮层*

**输出**：启动或停止屏幕按键显示浮层

**备注**：切换式命令：再次运行停止；Ctrl+Alt+P 暂停/恢复；外观由 rsKeyCastSettings 控制
