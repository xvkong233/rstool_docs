# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomPtsOnCrv：右键点击 rsDivideCrvByRoundedCount 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b35d546d-dd66-5374-afaa-162392f61154.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b35d546d-dd66-5374-afaa-162392f61154.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomPtsOnCrv · 曲线上随机点

> [rsMenu](./rsMenu) → **曲线** → 曲线上随机点

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsDivideCrvByRoundedCount](./rsDivideCrvByRoundedCount) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：沿选中的曲线随机撒点。想沿园路摆一排不那么整齐的树，可以先用「尽量均匀」，再过滤贴得太近的点。

**调用**：在 Rhino 命令行输入 `rsRandomPtsOnCrv`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRandomPtsOnCrv/image1.png'
</script>

## 视口示例

命令行里的数量是整组选线合计的采样数量。图中沿曲线分布的是独立点对象。

<ClientShot command :image-src="viewportImage" file="rsRandomPtsOnCrv-zh.png" alt="rsRandomPtsOnCrv · 曲线上随机点" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在选线时切换「分布模式」，选曲线并按 Enter。
2. 输入总点数，再输入删除接近点的公差。想保留全部采样点就填 0。
3. 看命令行报告的实际点数。如果少得太多，撤销重做并降低公差。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 分布模式 | Distribution | 选项 | 尽量均匀 | 尽量均匀、完全随机 | 完全随机允许局部聚集。大量布点时可先用它。 |
| 随机点数量 | Count | 数值 | 100 | 正整数 | 按曲线长度分配采样机会，长线通常分到更多点。 |
| 删除接近点公差 | Close-point tolerance | 数值 | 0.5 | 非负，模型单位 | 按点之间的空间距离过滤，删掉后不补点。 |

**输出**：生成过滤后留下的点，保留原曲线。

**备注**：需要严格等距时，使用 [rsDivideCrvByRoundedCount](./rsDivideCrvByRoundedCount)。
