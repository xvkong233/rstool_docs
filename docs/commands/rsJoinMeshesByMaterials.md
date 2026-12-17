# <span class="rstool-command-icon rstool-command-icon--heading" title="rsJoinMeshesByMaterials：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/aec84ebe-7904-58ad-be75-3893aa4dabfc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/aec84ebe-7904-58ad-be75-3893aa4dabfc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsJoinMeshesByMaterials · 按材质合并网格

> 模块：几何 / 网格

[← 返回命令目录](/commands/)

**功能**：将同图层、同材质的网格合并，减少导入模型中的零碎对象。

**调用**：在 Rhino 命令行输入 `rsJoinMeshesByMaterials`（命令行交互）

**交互流程**：

1. 预选或拾取网格。需要处理整个文档时，明确选择全图。
2. 默认按图层和材质分组。只想按材质归并时，再开启跨图层。
3. 核对将替换的原件数、结果数和跨层组数，再确认。

**备注**：每组至少要有两件有效网格。合并结果沿用首件有效来源的属性，其他网格的独有属性不会合并进来。
