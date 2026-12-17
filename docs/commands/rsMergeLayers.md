# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMergeLayers：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e78af8f2-8ab6-5e97-bd64-b4bde30301bf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e78af8f2-8ab6-5e97-bd64-b4bde30301bf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMergeLayers · 合并图层

> 模块：组织与选择 / 图层

[← 返回命令目录](/commands/)

**功能**：将所选多个源图层合并到目标图层，并删除源图层（含图块内部对象）

**调用**：在 Rhino 命令行输入 `rsMergeLayers`（命令行交互）

**交互流程**：

1. 命令行输入 rsMergeLayers
2. 在弹出的多图层选择对话框中选择要合并的源图层
3. 选择目标图层
4. 程序将源图层物体移入目标图层并删除源图层

**备注**：若源图层集合包含目标图层，则先从源列表移除目标图层

确认前先看影响清单，特别留意嵌套图块和范围外的共享实例。清单较长时可以滚动查看或复制。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=113669094511772&bvid=BV17MkHYKESX&cid=27394442555&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="【RhinoTips】如何一键合并带图块图层"></iframe>
*【RhinoTips】如何一键合并带图块图层*
