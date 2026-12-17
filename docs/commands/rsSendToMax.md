# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToMax：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/162239f8-71de-5f75-be57-c7614b24bd68.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/162239f8-71de-5f75-be57-c7614b24bd68.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToMax · 发送到 3ds Max

> 模块：辅助工具 / 导入导出

[← 返回命令目录](/commands/)

**功能**：将所选模型以网格传到 3ds Max。也可以从 Max 把选中的模型发回 Rhino。

**调用**：在 Rhino 命令行输入 `rsSendToMax`（命令行交互）

**交互流程**：

1. 打开目标 3ds Max。首次运行会检查配套脚本。若提示已更新，先保存工作，重新打开 Max 后再发送。
2. 在 Rhino 选择网格、曲面、多重曲面、挤出或 SubD。只保留一个可用的目标实例，等待接收确认。
3. 反向传输时，在 Max 选择「RSTool → 发送选中到 Rhino」。接收完成前保持目标 Rhino 文档打开。

**备注**：已核对的配套面向 3ds Max 2024。每次发送都会追加一批对象，重复发送不会覆盖上一批。基础色和可读取的漫反射贴图可以传递，复杂材质、修改器栈和原始 NURBS 控制结构不会完整保留。单批超过 100 万顶点或 200 万三角面时请拆批。
