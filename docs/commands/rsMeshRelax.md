# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMeshRelax：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/fdafa3b9-9467-5185-9d09-908df7059437.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/fdafa3b9-9467-5185-9d09-908df7059437.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMeshRelax · 网格均匀松弛

> [rsMenu](./rsMenu) → **网格** → 网格均匀松弛

[← 返回命令目录](/commands/)

**功能**：边界不动，把挤在一起的网格顶点逐渐摊开。适合给局部过密、疏密不均的网格整理分格。

**调用**：在 Rhino 命令行输入 `rsMeshRelax`（打开设置窗口）

## 界面怎么用

上方显示顶点数和固定边界点数，中间调弹力，下方控制预览。看边线变化，合适时暂停。

<ClientShot command file="rsMeshRelax-zh.png" alt="rsMeshRelax · 网格均匀松弛" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张网格，检查固定边界点数。
2. 启动预览，观察网格是否变得更均匀。变化太快就暂停，减少每帧步数。
3. 起伏被抹平时可以重置后降低平滑权重。满意后确认生成。

## 效果示例

![14 × 9 的网格经过 85 步松弛。外边界没有移动，内部歪斜的格子逐渐排齐。](../assets/rsMeshRelax/result.png)
*14 × 9 的网格经过 85 步松弛。外边界没有移动，内部歪斜的格子逐渐排齐。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 目标边长比例 | Target length scale | 数值 | 0.75 | 0.1–5 | 以原边长中位数为基准。 |
| 弹力强度 / 平滑权重 | Spring / smoothing | 数值 | 0.1 / 0.05 | 各 0–2 | 前者调边长，后者让顶点向邻点平均位置移动。 |
| 阻尼 | Damping | 数值 | 0.85 | 0–0.99 | 越大，保留的运动惯性越多。 |
| 每帧步数 | Steps per frame | 数值 | 3 | 1–30 | 降低数值便于观察中间变化。 |

**输出**：在当前图层生成新网格，隐藏原件。直接关闭则恢复原状。

**备注**：松弛调整的是顶点位置。需要改变网格面数时，先试 [rsTriRemesh](./rsTriRemesh)。
