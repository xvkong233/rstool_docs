# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDynamicComponent：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/abde5546-eeca-5c8e-b95f-68a25ea6b9af.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/abde5546-eeca-5c8e-b95f-68a25ea6b9af.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDynamicComponent · 动态组件面板

> 模块：动态组件 / 面板

[← 返回命令目录](/commands/)

**功能**：打开“动态组件”面板：显示当前选中实例的组件选项，或在编辑器模式下显示模板的组件编辑器。

**调用**：在 Rhino 命令行输入 `rsDynamicComponent`（打开设置窗口）

**交互流程**：

1. 选中实例，在「组件选项」里调整公开参数。多选时可以批量改。
2. 想让同一模板的实例一起改变，进入组件编辑器，暂存信息、参数和动作。
3. 检查预览和错误提示。点击「保存模板」，核对直接实例、上级实例、待移除定义和历史值的影响范围再确认。

**备注**：切换选择时可以回到同一文档的模板继续改草稿。草稿不会写进 3dm，关文档前记得保存模板。遇到冲突时先复制想保留的内容，再决定是否放弃。
