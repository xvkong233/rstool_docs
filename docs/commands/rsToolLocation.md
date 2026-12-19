# <span class="rstool-command-icon rstool-command-icon--heading" title="rsToolLocation：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b71298a1-6e5f-57d1-a9a0-c7d8dce4e187.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b71298a1-6e5f-57d1-a9a0-c7d8dce4e187.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsToolLocation · 打开插件目录

> [rsMenu](./rsMenu) → **辅助** → 打开插件目录

[← 返回命令目录](/commands/)

**功能**：打开当前 RSTool 插件所在的文件夹，查找配套扩展或确认 Rhino 正在加载哪份插件。

**调用**：在 Rhino 命令行输入 `rsToolLocation`（命令行交互）

<script setup>
import viewportImage from '../assets/rsToolLocation/example.svg'
</script>

## 操作示意

图示以找 SketchUp 同步扩展为例。具体安装方法见 [rsSendToSU](./rsSendToSU)。

<ClientShot command :image-src="viewportImage" file="rsToolLocation-zh.png" alt="rsToolLocation · 打开插件目录" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，等待资源管理器打开。
2. 核对目录，按文件名查找配套文件。

**输出**：在系统文件管理器中打开 RSTool 插件安装目录
