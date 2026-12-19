# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTriRemesh：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/6f055810-df45-5255-b918-365a8a6b3136.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/6f055810-df45-5255-b918-365a8a6b3136.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTriRemesh · 三角重构

> [rsMenu](./rsMenu) → **网格** → 三角重构

[← 返回命令目录](/commands/)

**功能**：把大小不一的网格面重新铺成以目标边长为参考的三角形，适合在松弛或后续网格编辑前统一疏密。

**调用**：在 Rhino 命令行输入 `rsTriRemesh`（命令行交互）

<script setup>
import viewportImage from '../assets/rsTriRemesh/result.png'
</script>

## 效果对比

右图用 0.65 个模型单位作目标边长，迭代 6 次。边缘附近的三角形仍会因轮廓而变化。

<ClientShot command :image-src="viewportImage" file="rsTriRemesh-zh.png" alt="rsTriRemesh · 三角重构" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张网格，输入期望的三角形边长。
2. 先用默认迭代次数查看结果。若细节丢失，重新显示原件，减小目标边长再试。

## 效果示例

![原网格在转弯处拉长。](../assets/rsTriRemesh/image1.png)
*原网格在转弯处拉长。*

![重构后的三角面沿漏斗表面分布。](../assets/rsTriRemesh/image2.png)
*重构后的三角面沿漏斗表面分布。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 目标边长 | Target length | 数值 | 包围盒对角线的 1/20 | ≥ 0.0001 | 单位跟随模型。 |
| 迭代次数 | Iterations | 数值 | 5 | 1–20 | 次数越多，计算时间通常越长。 |

**输出**：新建三角网格并隐藏输入。

**备注**：目标边长控制整体疏密，不能保证每条边完全等长。
