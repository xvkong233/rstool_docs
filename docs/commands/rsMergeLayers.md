# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMergeLayers：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e78af8f2-8ab6-5e97-bd64-b4bde30301bf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e78af8f2-8ab6-5e97-bd64-b4bde30301bf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMergeLayers · 合并图层

> [rsMenu](./rsMenu) → **图层** → 合并图层

[← 返回命令目录](/commands/)

**功能**：把多个图层的内容归到一层，顺便清理可以删除的空源层。比如把两套重复的标注图层并到正式出图层。

**调用**：在 Rhino 命令行输入 `rsMergeLayers`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMergeLayers/example.svg'
</script>

## 操作示意

图层列表会打开两次。先多选要合并的源层，再单选要保留的目标层。

<ClientShot command :image-src="viewportImage" file="rsMergeLayers-zh.png" alt="rsMergeLayers · 合并图层" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 第一次选源层。父层下面有子层时，把需要一起合并的子层也选上。
2. 第二次选目标层，确认后检查图层列表和随层材质。

**输出**：对象移入目标层，目标层成为当前层。仍有子层需要保留的父层不会被删掉。

**备注**：随层对象可能改用目标层材质。想保留来源材质和图层时，用 [rsMoveLayerObjs](./rsMoveLayerObjs)。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=113669094511772&bvid=BV17MkHYKESX&cid=27394442555&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="【RhinoTips】如何一键合并带图块图层"></iframe>
*【RhinoTips】如何一键合并带图块图层*
