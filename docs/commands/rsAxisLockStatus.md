# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAxisLockStatus：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e185ad8c-ba67-5a08-9e93-d12ce71862b8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e185ad8c-ba67-5a08-9e93-d12ce71862b8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAxisLockStatus · 轴向锁定状态

> [rsMenu](./rsMenu) → **2.0 与工具列** → 轴向锁定状态

[← 返回命令目录](/commands/)

**功能**：方向键没有锁定画线方向时，查一下轴锁是否开启、用的是哪套坐标。

**调用**：在 Rhino 命令行输入 `rsAxisLockStatus`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAxisLockStatus/example.svg'
</script>

## 操作示意

用方向键试一次取点，再查命令历史里的检测结果。

<ClientShot command :image-src="viewportImage" file="rsAxisLockStatus-zh.png" alt="rsAxisLockStatus · 轴向锁定状态" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，在 Rhino 命令行查看启用状态、世界坐标基准及最近的取点检测信息。
2. 若功能未开启，运行 rsAxisLock；若没有有效的带基点取点，请进入相应取点步骤后重试。

**输出**：在命令行打印方向键轴锁定的运行状态，帮助判断为什么按方向键没有锁轴。

**备注**：这是只读诊断命令，不修改几何、不自动开关轴锁，也不需要设置窗口。
