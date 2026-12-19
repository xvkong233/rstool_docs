# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsImportDynamicDwg · 导入 DWG 动态块

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：把 DWG 导入 Rhino，尝试把动态块已有的可见性状态转换成可以切换的组件选项。

**调用**：在 Rhino 命令行输入 `rsImportDynamicDwg`（命令行交互）

<script setup>
import viewportImage from '../assets/rsImportDynamicDwg/example.svg'
</script>

## 操作示意

图中用门的两种状态举例。导入对象数和成功转换数分开统计，能看到图形不一定能切换状态。

<ClientShot command :image-src="viewportImage" file="rsImportDynamicDwg-zh.png" alt="rsImportDynamicDwg · 导入 DWG 动态块" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 确认目标模型单位，运行命令并选择 DWG 文件。读取期间保持文档及单位不变。
2. 命令行会分别列出导入对象数、识别的动态实例数和成功转换数。转换成功时会打开动态组件面板。
3. 选择转换后的实例，切换可见性状态，核对外形和原图位置。

**输出**：导入 DWG，尝试把可识别的动态块可见性状态转为 RSTool 动态组件。

**备注**：文件上限 512 MB。动态状态提取需要 AutoCAD 2024–2027 和对应的 RSTool 配套。没有配套、单位无法确认或状态校验失败时，可能只得到普通导入结果。请按成功转换数判断，不能假定所有 CAD 动作都能编辑。
