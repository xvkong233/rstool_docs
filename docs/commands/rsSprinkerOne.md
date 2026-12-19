# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSprinkerOne：右键点击 rsSprinkerMutiple 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/94556e62-82ae-50be-9503-d32f6818add8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/94556e62-82ae-50be-9503-d32f6818add8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSprinkerOne · 单点散布

> [rsMenu](./rsMenu) → **变动** → 单点散布

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsSprinkerMutiple](./rsSprinkerMutiple) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：只有一种树或石块时，指定一个落地点就可以在目标上随机复制。

**调用**：在 Rhino 命令行输入 `rsSprinkerOne`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSprinkerOne/example.svg'
</script>

## 操作示意

选树干底部作参考点，能减少树根悬空的情况。

<ClientShot command :image-src="viewportImage" file="rsSprinkerOne-zh.png" alt="rsSprinkerOne · 单点散布" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 只选一个源物体，指定参考点。
2. 选择目标面、网格或 SubD。选择时设置数量、角度范围和缩放上下限。
3. 确认后检查落点和大小。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 角度范围 | AngleRange | double | 180 | >=0 | 随机旋转角度上限（度）：实际旋转 = PI*(angle/180)*rand |
| 散布数量 | Count | integer | 20 | >=1 | 在目标面上生成的随机点数量 |
| 最小缩放值 | MinimumScale | double | 0.8 | >=0.01 | 随机缩放比例下限 |
| 最大缩放值 | MaximumScale | double | 1.2 | >=0.01 | 随机缩放比例上限 |

**输出**：将所选单个物体按随机点、随机旋转与随机缩放散布到目标面/网格上

**备注**：目标面会被转为网格后在其上取点；每次复制位于不同随机位置。
