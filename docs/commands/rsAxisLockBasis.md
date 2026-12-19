# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAxisLockBasis：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9721000c-ce91-53f9-8d65-bba35be86c5f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9721000c-ce91-53f9-8d65-bba35be86c5f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAxisLockBasis · 轴锁定基准

> [rsMenu](./rsMenu) → **辅助** → 轴锁定基准

[← 返回命令目录](/commands/)

**功能**：查看方向键约束所用的坐标基准。当前使用世界轴，不改变视口工作平面。

**调用**：在 Rhino 命令行输入 `rsAxisLockBasis`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAxisLockBasis/example.svg'
</script>

## 操作示意

只想开关约束，请用 [rsAxisLock](./rsAxisLock)。

<ClientShot command :image-src="viewportImage" file="rsAxisLockBasis-zh.png" alt="rsAxisLockBasis · 轴锁定基准" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，查看世界坐标基准提示。
2. 需要开启或关闭方向键约束时，使用 rsAxisLock。

**输出**：将方向键轴锁定的基准确认为世界 XYZ 坐标，并输出当前使用的基准。

**备注**：当前实现只支持 World，不提供 CPlane 或自定义坐标选项，也不会修改 Rhino 当前工作平面。该命令不代替轴锁开关，无需设置窗口。
