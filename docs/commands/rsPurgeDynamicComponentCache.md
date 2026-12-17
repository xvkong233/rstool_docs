# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPurgeDynamicComponentCache：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3a39e93d-72d3-5765-acfa-4615002de852.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3a39e93d-72d3-5765-acfa-4615002de852.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPurgeDynamicComponentCache · 清理动态组件缓存

> 模块：动态组件 / 维护

[← 返回命令目录](/commands/)

**功能**：命令行报告清理的派生块数量。

**调用**：在 Rhino 命令行输入 `rsPurgeDynamicComponentCache`（命令行交互）

**交互流程**：

1. 命令行输入 rsPurgeDynamicComponentCache，清理动态组件中未被引用的派生块。
2. 回显“已清理 N 个无引用动态组件派生块”。

**备注**：仅删除无引用派生块，不影响仍在使用中的组件实例。适合在大量增删组件尺寸/变体后瘦身文档。

清理会保护当前会话暂存的草稿。
