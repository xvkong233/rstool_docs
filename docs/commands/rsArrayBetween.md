# <span class="rstool-command-icon rstool-command-icon--heading" title="rsArrayBetween：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4b1c0c69-ec16-57cf-957a-b072758a4030.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4b1c0c69-ec16-57cf-957a-b072758a4030.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsArrayBetween · 两对象间阵列

> [rsMenu](./rsMenu) → **变动** → 两对象间阵列

[← 返回命令目录](/commands/)

**功能**：在两点之间按等间距复制物体。比如两端相距 8 米，等分 4 段，每隔 2 米就会多一根柱子。

**调用**：在 Rhino 命令行输入 `rsArrayBetween`（命令行交互）

<script setup>
import viewportImage from '../assets/rsArrayBetween/example.svg'
</script>

## 操作示意

示意图中原柱在 A，四份新柱包括 B 处的末柱。

<ClientShot command :image-src="viewportImage" file="rsArrayBetween-zh.png" alt="rsArrayBetween · 两对象间阵列" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选要复制的物体，拾取起始参考点。
2. 点结束参考点，调整等分数量，查看预览。
3. 回车生成，原件留在原处。

## 效果示例

![Rhino Perspective 视口：黄色气球狗形状物体（左下 1 个 + 几个黄副本）与一长串沿对角线均匀复制排列的黑色气球狗（rsArrayBetween 阵列结果）](../assets/rsArrayBetween/image1.png)
*图 1：rsArrayBetween 阵列效果。Rhino Perspective 视口（左上角 Perspective 标签，左下角坐标轴）中：左下角有一个黄色气球狗形状物体及其周围几个黄色副本（输入/参照），沿从左下到右上的对角线均匀排布着约 10+ 个黑色气球狗副本——这正是命令在两参考点（起点、终点）连线方向上按指定份数均匀复制的阵列结果；间距由两参考点距离与数量参数决定，原物体保留为黄色作为参照*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 等分数量 | Divisions | 数值 | 10 | ≥ 1 | 每段末端生成一份。 |

**输出**：沿起止两参考点连线方向，均匀复制并生成指定份数的物体阵列

**备注**：开始和结束参考点必须分开。起点选在原件外时，复制的位置也会保留相同偏移。
