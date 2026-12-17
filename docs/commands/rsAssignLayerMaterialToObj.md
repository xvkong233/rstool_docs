# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAssignLayerMaterialToObj：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/156d11bf-f2ff-517c-907e-11cc75903b06.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/156d11bf-f2ff-517c-907e-11cc75903b06.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAssignLayerMaterialToObj · 图层材质赋给对象

> 模块：组织与选择 / 图层

[← 返回命令目录](/commands/)

**功能**：把所选物体的随层材质改为随物体，让它换层后仍保留原来的材质。

**调用**：在 Rhino 命令行输入 `rsAssignLayerMaterialToObj`（命令行交互）

**交互流程**：

1. 选中要处理的对象，先检查默认范围。只有选中且材质随层的对象会更新。
2. 需要处理图层上的其他对象时再扩大范围，核对未选中项、块定义、隐藏和锁定数量后确认。

**备注**：修改共享块定义会影响其他实例。
