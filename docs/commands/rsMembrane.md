# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMembrane：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7bfbaa6e-c495-5beb-b52f-136ad6722454.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7bfbaa6e-c495-5beb-b52f-136ad6722454.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMembrane · 膜结构找形

> [rsMenu](./rsMenu) → **物理模拟** → 膜结构找形

[← 返回命令目录](/commands/)

**功能**：给雨棚或张拉膜找形。用点固定网格的几个位置，观察其余部分在弹力和重力作用下怎样下垂。

**调用**：在 Rhino 命令行输入 `rsMembrane`（打开设置窗口）

## 界面怎么用

从四角固定的矩形网格开始，调重力时留意跨中最低点。

<ClientShot command file="rsMembrane-zh.png" alt="rsMembrane · 膜结构找形" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在网格四角放好点对象。选网格，再选至少两个锚固点。
2. 打开实时预览，逐渐增加重力，比较边缘弧度和跨中下垂。
3. 点「生成」保留新网格。

## 效果示例

![求解示例。左侧是原网格，右侧固定四角，向下施加 1.5 m/s² 的重力。](../assets/rsMembrane/result.png)
*求解示例。左侧是原网格，右侧固定四角，向下施加 1.5 m/s² 的重力。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 弹力 | Elasticity | double | 50.0 | 0 – 1000，增量 5，1 位小数 | 抗收缩能力；越大越接近原始边长、收缩越弱 |
| 重力 | Gravity | double | 0.0 | 0 – 1000 (m/s²)，增量 0.5，2 位小数 | 沿世界 -Z 的重力加速度，允许为 0 |

**输出**：生成找形后的网格。

**备注**：预览时可隐藏原始网格。要固定整个外圈再鼓起中间，可试 [rsBubble](./rsBubble)。
