# <span class="rstool-command-icon rstool-command-icon--heading" title="rsNewLayer：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d0354ebf-596f-5c33-8fa6-aced691ad74a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d0354ebf-596f-5c33-8fa6-aced691ad74a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsNewLayer · 新建图层

> [rsMenu](./rsMenu) → **图层** → 新建图层

[← 返回命令目录](/commands/)

**功能**：输入一个名字就能建层并切过去。同级已有同名图层时，直接切到那一层，适合画图中途快速换层。

**调用**：在 Rhino 命令行输入 `rsNewLayer`（命令行交互）

<script setup>
import viewportImage from '../assets/rsNewLayer/example.svg'
</script>

## 操作示意

例如正在 Level 1 下的 Wall 层画墙，接着画门。输入 Door，新层和 Wall 并排放在 Level 1 下。

<ClientShot command :image-src="viewportImage" file="rsNewLayer-zh.png" alt="rsNewLayer · 新建图层" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 检查当前图层的位置。想在某个父层下加一层，先切到它已有的一个子层。
2. 输入单个图层名称，按回车。查看图层面板里的当前层勾号。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 图层名称 | Layer name | 文本 | 手动输入 | 1–255 个字符 | 只输一层的名称，不要用双冒号拼路径。 |

**输出**：新建或切换到同级图层，已有对象仍留在原层。

**备注**：同级名称匹配不区分大小写。目标层和上级层需要可见、未锁定。
