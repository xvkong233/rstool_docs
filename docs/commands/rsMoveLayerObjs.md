# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveLayerObjs：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/56949ccf-e721-546f-a0a2-462365762cab.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/56949ccf-e721-546f-a0a2-462365762cab.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveLayerObjs · 移动图层对象

> 模块：组织与选择 / 图层

[← 返回命令目录](/commands/)

**功能**：将所选对象及其图块涉及的所有源图层中的物体移动到目标图层，并把随层材质固化到物体

**调用**：在 Rhino 命令行输入 `rsMoveLayerObjs`（命令行交互）

**交互流程**：

1. 命令行输入 rsMoveLayerObjs
2. 选择参考物体（自动识别其及内部图块涉及的源图层）
3. 在弹出的图层选择对话框中选择目标图层
4. 程序将涉及图层内模型空间与图块定义中的物体移入目标图层（固化随层材质）

**备注**：递归处理嵌套图块；勾选随层材质的物体会被转为随物体材质再移动；目标图层用 ShowSelectLayerDialog 选择

确认前先看影响清单，特别留意嵌套图块和范围外的共享实例。清单较长时可以滚动查看或复制。
