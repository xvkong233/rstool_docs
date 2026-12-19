# <span class="rstool-command-icon rstool-command-icon--heading" title="rsUnifyQuadMesh：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5e493588-309a-51c2-983e-8c1518b4ec86.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5e493588-309a-51c2-983e-8c1518b4ec86.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsUnifyQuadMesh · 统一四边面网格

> [rsMenu](./rsMenu) → **网格** → 统一四边面网格

[← 返回命令目录](/commands/)

**功能**：当网格看起来很规整，按面编号选取时却东一块西一块，可以先整理四边面的顺序和局部方向。

**调用**：在 Rhino 命令行输入 `rsUnifyQuadMesh`（命令行交互）

<script setup>
import viewportImage from '../assets/rsUnifyQuadMesh/example.svg'
</script>

## 操作示意

看数字的先后和箭头方向。整理后轮廓没动，变化在面列表和每个面的顶点顺序里。

<ClientShot command :image-src="viewportImage" file="rsUnifyQuadMesh-zh.png" alt="rsUnifyQuadMesh · 统一四边面网格" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一张以四边面为主的网格。
2. 确认后，命令沿相邻四边面遍历，逐片整理连通区域。
3. 在后续按索引取面的操作里抽查相邻几行。

**输出**：新建整理后的网格并隐藏原件，三角面和未遍历到的面留在列表末尾。

**备注**：原有的面编号会改变。这个命令不负责把三角面转成四边面，也不会展开贴图 UV。
