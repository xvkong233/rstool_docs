# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDynamicComponentInteract：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/44ba278e-5a47-5c5f-95b4-40057158a1c3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/44ba278e-5a47-5c5f-95b4-40057158a1c3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDynamicComponentInteract · 动态组件交互

> [rsMenu](./rsMenu) → **动态组件** → 动态组件交互

[← 返回命令目录](/commands/)

**功能**：直接执行模板里已经定义的动作。例如选几扇同款的动态门，一起打开或关上。

**调用**：在 Rhino 命令行输入 `rsDynamicComponentInteract`（命令行交互）

<script setup>
import viewportImage from '../assets/rsDynamicComponentInteract/example.svg'
</script>

## 操作示意

图中用双开门教学样例说明「开关门」动作。虚线表示门扇转过的范围。

<ClientShot command :image-src="viewportImage" file="rsDynamicComponentInteract-zh.png" alt="rsDynamicComponentInteract · 动态组件交互" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一个或多个来自同一模板的动态实例。
2. 只有一个动作时直接执行。有多个时，按命令行显示的对应关系选择动作。
3. 检查门扇和把手是否一起运动，并查看命令行报告的实例数。

**输出**：更新选中实例的动作状态和几何。

**备注**：没有动作时，到 [组件编辑器](./rsDynamicComponent) 的「交互动作」中添加并保存。
