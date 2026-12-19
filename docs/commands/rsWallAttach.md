# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallAttach：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e21649df-5d5d-5e77-a74a-69e4012b171d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e21649df-5d5d-5e77-a74a-69e4012b171d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallAttach · 墙体附着

> [rsMenu](./rsMenu) → **建筑** → 墙体附着

[← 返回命令目录](/commands/)

**功能**：将三维参数墙或幕墙的顶部、底部贴合楼板或曲面。

**调用**：在 Rhino 命令行输入 `rsWallAttach`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWallAttach/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「指定墙顶」和「贴合屋面」的说明。

<ClientShot command :image-src="viewportImage" file="rsWallAttach-zh.png" alt="rsWallAttach · 墙体附着" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中需要调整的一道或多道三维参数墙、幕墙。
2. 在命令行选 Top（顶部）或 Base（底部），再拾取楼板、曲面，或用 Ctrl+Shift 选子面。连续面可多选。
3. 按 Enter 检查橙色预览。贴楼板时如果墙头穿到板面，切换楼板面，确认贴到了板底后再按 Enter。Esc 取消。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 附着部位 | Top / Base | 选项 | 上次使用 | 顶部 / 底部 | 两端分别设置。 |
| 标高偏移 | Offset | 长度 | 0（首次） | 文档单位 | 沿世界 Z 轴偏移，正值向上。 |
| 关联目标 | Linked | 开关 | 开启（首次） | Yes / No | 开启后，目标变化时尝试更新附着。 |
| 切换楼板面 | SlabFace | 开关 | 近侧 | Near / Far | 近侧使用距墙端更近的一面：墙顶取楼板底面，墙底取顶面。选 Far 互换。 |

**输出**：更新所选墙或幕墙的顶部、底部轮廓，保留参数对象及有效洞口。

**备注**：坡屋顶、斜楼板下的墙可先做顶部附着，再处理墙底。预览失败时检查目标面覆盖、墙高和现有门窗的净空。需要恢复附着前的轮廓，用 [rsWallDetach](/commands/rsWallDetach)。
