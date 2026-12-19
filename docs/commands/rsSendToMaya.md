# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToMaya：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToMaya · 发送模型到Maya

> [rsMenu](./rsMenu) → **SubD 辅助** → 发送模型到Maya

[← 返回命令目录](/commands/)

**功能**：把 Rhino 里选好的模型发送到 Maya。要延续同一套构图，可以捎上一个命名视图，也能只发当前相机。

**调用**：在 Rhino 命令行输入 `rsSendToMaya`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSendToMaya/example.svg'
</script>

## 操作示意

图中模型和 View 01 一起发送。只需要传相机时，启动命令前先取消物体选择。

<ClientShot command :image-src="viewportImage" file="rsSendToMaya-zh.png" alt="rsSendToMaya · 发送模型到Maya" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 只发模型，先选物体再运行。若文档里有命名视图，在「选择发送内容」处回车。
2. 需要带视角时，改选「同步命名视图」，输入要发送的视图编号。
3. 只发相机时切到模型视图，不预选物体，运行后在选择对象的提示处选「发送相机」。

**输出**：发送到最近激活的在线 Maya。没有在线实例时，传输排队，启动已加载接收模块的 Maya 后再接收。

**备注**：看 Rhino 命令行区分已发送、已排队和接收模块安装提示。反向传输用 [rsCopyMayaToRhino](./rsCopyMayaToRhino)。
