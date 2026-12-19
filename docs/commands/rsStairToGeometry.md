# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsStairToGeometry · 楼梯转普通物体

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：把三维参数楼梯转为普通 Brep 构件。转换会移除原参数对象，建议先复制一份。

**调用**：在 Rhino 命令行输入 `rsStairToGeometry`（命令行交互）

<script setup>
import viewportImage from '../assets/rsStairToGeometry/example.svg'
</script>

## 操作示意

左边还能在属性里调整参数。右边可以直接用 Rhino 几何工具编辑。

<ClientShot command :image-src="viewportImage" file="rsStairToGeometry-zh.png" alt="rsStairToGeometry · 楼梯转普通物体" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 输入 rsStairToGeometry，选择一座或多座参数三维楼梯。
2. 确认转换；必要时 Undo 恢复参数对象。

**输出**：普通楼梯 Brep 构件。

**备注**：保留整体位置、图层、分组、用户属性和构件外观。扶手原本可能是开放 Brep，转换不会强制封闭。转成普通几何后不再用楼梯属性页改尺寸。
