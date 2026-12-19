# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFilterHeavyObjects：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/477fdf09-1b3a-5d5d-8822-0fe041d3ca4a.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/477fdf09-1b3a-5d5d-8822-0fe041d3ca4a.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFilterHeavyObjects · 筛选重对象

> [rsMenu](./rsMenu) → **辅助** → 筛选重对象

[← 返回命令目录](/commands/)

**功能**：找出拖慢模型显示的候选对象，暂时只显示排名靠前的几项，便于检查高面数网格和复杂图块。

**调用**：在 Rhino 命令行输入 `rsFilterHeavyObjects`（命令行交互）

<script setup>
import viewportImage from '../assets/rsFilterHeavyObjects/example.svg'
</script>

## 操作示意

排名来自几何复杂度估算。一个条目可能对应多个图块实例。

<ClientShot command :image-src="viewportImage" file="rsFilterHeavyObjects-zh.png" alt="rsFilterHeavyObjects · 筛选重对象" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在命令行查看条目总数和前 20 项。
2. 输入保留的条目数。只想查看排名，输入 0 或按 Esc。
3. 检查隔离结果。其余可编辑物体会隐藏，可用 Undo 撤销。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 保留条目数 | keepCount | integer | （用户输入） | 1~条目总数 | 只保留权重排名前 N 的条目，其余隐藏 |

**输出**：按几何复杂度权重排序，仅保留最重的 N 个物体/图块（及其图层），隐藏其余物体

**备注**：权重按网格顶点/面、Brep 面/边/顶点、曲线控制点等估算；图块按定义递归累加
