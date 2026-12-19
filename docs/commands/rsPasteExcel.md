# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPasteExcel：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/371553e1-9ac8-5407-9bd7-25650011cfda.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/371553e1-9ac8-5407-9bd7-25650011cfda.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPasteExcel · 粘贴 Excel到Rhino

> [rsMenu](./rsMenu) → **辅助** → 粘贴 Excel到Rhino

[← 返回命令目录](/commands/)

**功能**：把 Excel 选区变成可在 Rhino 中编辑的表格线和文字，按单元格组织，支持合并单元格。

**调用**：在 Rhino 命令行输入 `rsPasteExcel`（命令行交互）

<script setup>
import viewportImage from '../assets/rsPasteExcel/example.svg'
</script>

## 操作示意

表格从左上角向右下展开，先试几行检查图纸比例。

<ClientShot command :image-src="viewportImage" file="rsPasteExcel-zh.png" alt="rsPasteExcel · 粘贴 Excel到Rhino" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在 Excel 中直接复制单元格区域，保留表格格式。
2. 回到 Rhino 运行命令，拾点前调行高、列宽和字高。
3. 点表格左上角，检查边框和文字是否合适。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 行高 | RowHeight | double | 5.0 | 0.1~1000 | 表格行高度 |
| 列宽 | ColumnWidth | double | 20.0 | 0.1~1000 | 表格列宽度 |
| 文字高度 | TextHeight | double | 2.5 | 0.1~500 | 单元格文字高度 |

**输出**：从剪贴板的 Excel HTML 表格生成由矩形边框曲线与文字组成的 Rhino 表格（自动处理合并单元格）

**备注**：剪贴板里只有纯文本时，请回到 Excel 重新复制单元格。
