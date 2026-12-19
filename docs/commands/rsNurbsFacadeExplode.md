# <span class="rstool-command-icon rstool-command-icon--heading" title="rsNurbsFacadeExplode：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c9842c80-5d44-5824-86da-1b9f8cd5cbde.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c9842c80-5d44-5824-86da-1b9f8cd5cbde.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsNurbsFacadeExplode · 分解参数表皮

> [rsMenu](./rsMenu) → **表皮** → 分解参数表皮

[← 返回命令目录](/commands/)

**功能**：把一件参数表皮变成可单独编辑的普通构件，适合定稿后交给其他人继续建模。

**调用**：在 Rhino 命令行输入 `rsNurbsFacadeExplode`（命令行交互）

<script setup>
import viewportImage from '../assets/rsNurbsFacadeExplode/example.svg'
</script>

## 操作示意

左图整片一起选，右图可以单独选其中一块。分解保留每块构件的完整形状。

<ClientShot command :image-src="viewportImage" file="rsNurbsFacadeExplode-zh.png" alt="rsNurbsFacadeExplode · 分解参数表皮" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先在编辑器里应用需要保留的修改。若想保留参数源，改用属性页的 Bake。
2. 选一件 rsNurbsFacade 参数表皮执行命令，或启动命令后按提示点选。
3. 在视口点一块构件，检查能否独立编辑。

**输出**：生成普通 Brep、网格或 SubD 单元，删除原来的参数表皮。

**备注**：刚分解完想恢复参数编辑时，可用 Rhino 撤销。只读取已应用的造型，未提交的预览不会带入。
