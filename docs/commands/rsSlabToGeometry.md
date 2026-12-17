# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsSlabToGeometry · 楼板转普通几何

> 模块：建筑 / 建筑构件

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：将参数楼板转换为普通 Brep，方便后续自由建模。

**调用**：在 Rhino 命令行输入 `rsSlabToGeometry`（命令行交互）

**交互流程**：

1. 选择一个或多个参数楼板，按 Enter 确认。
2. 检查新生成的普通 Brep，继续使用 Rhino 的几何编辑命令。

**输出**：每个所选对象替换为一个普通 Brep，可用 Rhino 撤销恢复。

**备注**：转换后失去参数楼板的属性编辑能力。需要同时留一份可改尺寸的楼板时，先复制再转换。创建参数对象请用 [rsSlab](/commands/rsSlab)。
