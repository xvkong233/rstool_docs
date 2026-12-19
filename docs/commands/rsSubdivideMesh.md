# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSubdivideMesh：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e8d79d3b-b944-56f1-be02-664d9a8c6a1f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e8d79d3b-b944-56f1-be02-664d9a8c6a1f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSubdivideMesh · 细分网格

> [rsMenu](./rsMenu) → **网格** → 细分网格

[← 返回命令目录](/commands/)

**功能**：用 Catmull–Clark 细分把粗糙的网格体量变得圆润。先用少量面定形，最后再加密。

**调用**：在 Rhino 命令行输入 `rsSubdivideMesh`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSubdivideMesh/result.png'
</script>

## 效果对比

盒子连续细分两次，观察转角变圆后轮廓的变化。

<ClientShot command :image-src="viewportImage" file="rsSubdivideMesh-zh.png" alt="rsSubdivideMesh · 细分网格" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张网格，先把细分次数设为 1。
2. 有开放边界时，选择自由、固定角点或固定边缘。回车确认。

## 效果示例

![低面数漏斗，转折处呈直角。](../assets/rsSubdivideMesh/image1.png)
*低面数漏斗，转折处呈直角。*

![细分后，漏斗口过渡更平滑。](../assets/rsSubdivideMesh/image2.png)
*细分后，漏斗口过渡更平滑。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 次数 | Passes | 数值 | 1 | 1–6 | 每轮都会增加面数，建议逐次检查。 |
| 边界 | Boundary | 选项 | 固定角点 | 自由 / 固定角点 / 固定边缘 | 要保留整条接缝时选固定边缘。 |

**输出**：生成更细密的平滑网格，隐藏原网格。

**备注**：固定边缘针对开放边界。处理闭合盒子时，它不会锁住盒子上所有的棱。
