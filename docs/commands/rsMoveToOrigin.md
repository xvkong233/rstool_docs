# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveToOrigin：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f24663d4-964a-52fc-b423-2c0fd7516e8d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f24663d4-964a-52fc-b423-2c0fd7516e8d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveToOrigin · 移动到原点

> 模块：几何 / 对象变换

[← 返回命令目录](/commands/)

**功能**：将指定基点移到世界原点，整个模型随之平移，包括隐藏和锁定对象。

**调用**：在 Rhino 命令行输入 `rsMoveToOrigin`（命令行交互）

**交互流程**：

1. 先确认需要整体移动模型。只想移动几件物体时，请用 Rhino 的 Move。
2. 拾取参考点，按当前模型单位检查 XYZ 偏移，以及隐藏、锁定和引用对象的提示。
3. 基点不合适就重选。确认后检查模型与外部参照的位置。

**备注**：预选几个对象并不会缩小本命令的移动范围。
