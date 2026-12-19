# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCopy：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bd2e6661-e556-5292-958e-0da90ad05adf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bd2e6661-e556-5292-958e-0da90ad05adf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCopy · 带原点Copy

> [rsMenu](./rsMenu) → **辅助** → 带原点Copy

[← 返回命令目录](/commands/)

**功能**：复制物体时记住一个对齐点，比如柱脚或轴线交点，换文件后还能用这个点精确放置。

**调用**：在 Rhino 命令行输入 `rsCopy`（命令行交互）

<script setup>
import viewportImage from '../assets/rsCopy/example.svg'
</script>

## 操作示意

两份图里的橙点代表同一处对齐位置。后续请用 [rsPaste](./rsPaste)。

<ClientShot command :image-src="viewportImage" file="rsCopy-zh.png" alt="rsCopy · 带原点Copy" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选对象，再捕捉复制参考点。
2. 等复制完成后切换文件，运行 rsPaste。

**输出**：将选中的物体（含图层、材质、嵌套块定义）与参考点写入 RSTool 本地临时剪贴板，供 rsPaste 使用
