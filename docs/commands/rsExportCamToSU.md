# <span class="rstool-command-icon rstool-command-icon--heading" title="rsExportCamToSU：右键点击 rsImportCamFromSU 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b9293776-c4dc-563e-b51d-a3c03115e25a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b9293776-c4dc-563e-b51d-a3c03115e25a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsExportCamToSU · 导出相机到SU

> [rsMenu](./rsMenu) → **视角** → 导出相机到SU

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsImportCamFromSU](./rsImportCamFromSU) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：把当前 Rhino 视口的相机发送给 SketchUp，方便沿用同一个镜头。

**调用**：在 Rhino 命令行输入 `rsExportCamToSU`（命令行交互）

<script setup>
import viewportImage from '../assets/rsExportCamToSU/example.svg'
</script>

## 操作示意

这一步只传相机。模型也要同步时，另用 [rsSendToSU](./rsSendToSU)。

<ClientShot command :image-src="viewportImage" file="rsExportCamToSU-zh.png" alt="rsExportCamToSU · 导出相机到SU" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 激活 Rhino 中取好景的视口，运行命令。
2. 检查命令行的发送结果，再到 SketchUp 同步扩展中点「从 Rhino 粘贴相机」。

**输出**：把相机参数写入本机同步文件和剪贴板。

**备注**：若提示其中一路写入失败，粘贴后请核对机位。模型位置与画幅比例都会影响两边构图。
