# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCopyMayaToRhino：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/926c878b-4ffa-592a-812f-452c0824c52a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/926c878b-4ffa-592a-812f-452c0824c52a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCopyMayaToRhino · Maya文件复制到Rhino

> [rsMenu](./rsMenu) → **SubD 辅助** → Maya文件复制到Rhino

[← 返回命令目录](/commands/)

**功能**：把 Maya 模型带进 Rhino。运行一次可以开启自动接收，也可以读入剪贴板中已有的 Maya 模型数据。

**调用**：在 Rhino 命令行输入 `rsCopyMayaToRhino`（命令行交互）

<script setup>
import viewportImage from '../assets/rsCopyMayaToRhino/example.svg'
</script>

## 操作示意

图中同一尺寸从厘米换算成毫米。收到模型先看朝向，再量一段已知长度。

<ClientShot command :image-src="viewportImage" file="rsCopyMayaToRhino-zh.png" alt="rsCopyMayaToRhino · Maya文件复制到Rhino" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先打开要接收模型的 Rhino 文档。用 [rsMayaTransferSettings](./rsMayaTransferSettings) 设好方向、单位和 SubD 导入方式。
2. 在 Rhino 运行命令开启接收。即使提示剪贴板为空，仍可接收之后从 Maya 发来的内容。
3. 在已加载 RSTool 同步模块的 Maya 中选择模型，点「发送模型到 Rhino」。也可以一起发送当前相机。

**输出**：模型进入接收文档。随模型发送的相机可更新当前模型视图。

**备注**：走剪贴板时，先复制 Maya ASCII 或 RSTool 支持的剪贴板数据，再运行命令，按提示核对导入选项后回车。复制一个文件路径无法传输模型。
