# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCadXref：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/2341f7f2-6ce6-53d8-8a54-0ca897c13752.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/2341f7f2-6ce6-53d8-8a54-0ca897c13752.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCadXref · CAD 外部参照

> [rsMenu](./rsMenu) → **辅助** → CAD 外部参照

[← 返回命令目录](/commands/)

**功能**：从 DWG 或 DXF 图纸中圈一块底图放进 Rhino，保留外部链接，收到新版图纸后手动刷新。

**调用**：在 Rhino 命令行输入 `rsCadXref`（命令行交互）

<script setup>
import viewportImage from '../assets/rsCadXref/example.svg'
</script>

## 操作示意

用闭合多段线界定范围。修改边界可以重新取图，解除链接则留下普通图块。

<ClientShot command :image-src="viewportImage" file="rsCadXref-zh.png" alt="rsCadXref · CAD 外部参照" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先画一条闭合、共面的多段线。边界可以有凹角，不能自交、带孔或包含重复短边。
2. 回车选择「链接」，选图纸，确认源文件的实际单位，再选范围线。原图纸和范围线都会保留。
3. 拖动橙色控制边界或调整顶点可重新裁剪。CAD 图纸另存修改后，选中参照块或橙线，再运行命令刷新。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 刷新 | Refresh | 选项 |  |  | 重新读取已保存的路径和单位，更新裁剪范围内的内容。 |
| 更换路径 | Change path | 选项 |  |  | 文件位置改变时重新指定来源并核对单位。 |
| 修改边界 | Edit boundary | 选项 |  |  | 更新保留范围。复制的参照可独立调整边界。 |
| 解除链接 | Detach | 选项 |  |  | 移除管理信息和控制边界，保留普通图块。 |

**输出**：从 DWG 或 DXF 模型空间裁出需要的底图，作为可刷新的图块放进 Rhino。

**备注**：源文件改动后需要手动刷新。想保留一版固定的底图，可用「解除链接」留下当前图块。
