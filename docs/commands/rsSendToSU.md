# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToSU：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e313c33d-c519-597d-a167-cea2c7c8ab5e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e313c33d-c519-597d-a167-cea2c7c8ab5e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToSU · 发送模型到SketchUp

> [rsMenu](./rsMenu) → **辅助** → 发送模型到SketchUp

[← 返回命令目录](/commands/)

**功能**：把当前选中的 Rhino 模型传给 SketchUp，按图层整理组件。也可以用配套扩展把模型发回 Rhino。

**调用**：在 Rhino 命令行输入 `rsSendToSU`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSendToSU/example.svg'
</script>

## 操作示意

先选一小组有图块的物体，接收后检查组件层级，再发送整批。

<ClientShot command :image-src="viewportImage" file="rsSendToSU-zh.png" alt="rsSendToSU · 发送模型到SketchUp" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 首次运行会检查 SketchUp 2022–2027 的配套扩展。若提示已更新，请保存工作并重新打开 SketchUp。
2. 预选物体或按命令行提示选择。普通物体各自成组件，同层物体放进外层组件，已有图块保留共享与嵌套关系。
3. 查看发送和接收状态。若接收端正忙，等它空闲后再检查，避免重复发送。
4. 反向发送可在 SketchUp 扩展菜单选「RSTool Rhino-SU 同步 → 发送模型到 Rhino」。

**输出**：把所选物体按图层和组件整理后直接传给 SketchUp，也能从 SketchUp 发回 Rhino。

**备注**：手动安装配套时，输入 [rsToolLocation](./rsToolLocation) 打开插件目录，在 SketchUp 扩展程序管理器安装包内的 `RSTool-RhinoSUSync.rbz` 并重开 SketchUp。只想交付文件时，用 [rsSuExport](./rsSuExport) 保存 SKP。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117049552608868&bvid=BV1EMuH6SEdt&cid=40663515751&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 发送模型到SketchUp（Send to SketchUp）演示教学（B 站）"></iframe>
*RsTool · 发送模型到SketchUp（Send to SketchUp）演示教学（B 站）*
