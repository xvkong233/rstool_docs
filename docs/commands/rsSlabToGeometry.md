# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsSlabToGeometry · 楼板转普通几何

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：把参数楼板转为普通 Brep 构件。转换会移除原参数对象，建议先复制一份。

**调用**：在 Rhino 命令行输入 `rsSlabToGeometry`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSlabToGeometry/example.svg'
</script>

## 操作示意

左边还能在属性里调整参数。右边可以直接用 Rhino 几何工具编辑。

<ClientShot command :image-src="viewportImage" file="rsSlabToGeometry-zh.png" alt="rsSlabToGeometry · 楼板转普通几何" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一个或多个参数楼板，按 Enter 确认。
2. 检查新生成的普通 Brep，继续使用 Rhino 的几何编辑命令。

**输出**：每个所选对象替换为一个普通 Brep，可用 Rhino 撤销恢复。

**备注**：转换后失去参数楼板的属性编辑能力。需要同时留一份可改尺寸的楼板时，先复制再转换。创建参数对象请用 [rsSlab](/commands/rsSlab)。
