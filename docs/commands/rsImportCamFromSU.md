# <span class="rstool-command-icon rstool-command-icon--heading" title="rsImportCamFromSU：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b9293776-c4dc-563e-b51d-a3c03115e25a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b9293776-c4dc-563e-b51d-a3c03115e25a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsImportCamFromSU · 从SU导入相机

> [rsMenu](./rsMenu) → **视角** → 从SU导入相机

[← 返回命令目录](/commands/)

**功能**：把 SketchUp 里调好的构图带回当前 Rhino 视口，方便两边对照同一个角度。

**调用**：在 Rhino 命令行输入 `rsImportCamFromSU`（命令行交互）

<script setup>
import viewportImage from '../assets/rsImportCamFromSU/example.svg'
</script>

## 操作示意

先装好 [Rhino 与 SketchUp 同步扩展](./rsSendToSU)。两边模型的原点和方向要对应。

<ClientShot command :image-src="viewportImage" file="rsImportCamFromSU-zh.png" alt="rsImportCamFromSU · 从SU导入相机" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在 SketchUp 调好视图，点同步扩展的「复制相机到 Rhino」。
2. 激活 Rhino 目标视口，运行本命令。
3. 核对投影和构图。画面有裁切时比较两边视窗的宽高比。

**输出**：更新当前视图相机。

**备注**：优先读取相机同步文件，读取失败时再尝试剪贴板。若导入的是旧机位，请从 SketchUp 重新复制。
