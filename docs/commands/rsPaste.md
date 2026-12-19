# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPaste：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ba63b5e7-477c-5ab6-83e7-91be4572ee1a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ba63b5e7-477c-5ab6-83e7-91be4572ee1a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPaste · 带原点Paste

> [rsMenu](./rsMenu) → **辅助** → 带原点Paste

[← 返回命令目录](/commands/)

**功能**：把上一次 rsCopy 记录的物体放到指定位置。点哪里，复制时指定的参考点就对齐到哪里。

**调用**：在 Rhino 命令行输入 `rsPaste`（命令行交互）

<script setup>
import viewportImage from '../assets/rsPaste/example.svg'
</script>

## 操作示意

先用 [rsCopy](./rsCopy) 记录基点。粘贴前检查两个文件的单位。

<ClientShot command :image-src="viewportImage" file="rsPaste-zh.png" alt="rsPaste · 带原点Paste" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 打开目标文件，运行命令。
2. 移动鼠标查看预览，捕捉到目标点后确认。
3. 检查图层和块实例，量一段已知尺寸核对单位。

**输出**：根据参考点将剪贴板中的物体粘贴到文档，自动重建块定义、图层与材质
