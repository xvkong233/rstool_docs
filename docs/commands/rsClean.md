# <span class="rstool-command-icon rstool-command-icon--heading" title="rsClean：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/72bfdaee-bc7d-53ee-9f3f-6c626696ca64.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/72bfdaee-bc7d-53ee-9f3f-6c626696ca64.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsClean · 深度清理

> [rsMenu](./rsMenu) → **辅助** → 深度清理

[← 返回命令目录](/commands/)

**功能**：模型交付前找出没用到的资源和重复项。先分析清单，再决定要删除或合并哪些内容。

**调用**：在 Rhino 命令行输入 `rsClean`（打开设置窗口）

## 界面怎么用

上半部分决定检查项目，下半部分显示待处理清单与执行结果。

<ClientShot command file="rsClean-zh.png" alt="rsClean · 深度清理" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先退出块或组内编辑，勾选要检查的项目，点击「分析当前文档」。
2. 逐项核对删除、合并和跳过清单。更改选项或模型后需要重新分析。
3. 确认范围无误后点击「清理」，查看执行结果。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 清理未使用材质 | RemoveUnusedMaterials | toggle | true | 开/关 | 删除文档中未被引用的材质 |
| 清理空图层 | RemoveEmptyLayers | toggle | true | 开/关 | 删除空图层 |
| 清理未使用块定义 | RemoveUnusedBlockDefinitions | toggle | true | 开/关 | 删除未被引用的块定义 |
| 合并同名材质 | Merge duplicate materials | 开关 | 开启 |  | 只合并名称和内容一致且未使用的重复材质。 |
| 合并同路径图层 | Merge layers by full path | 开关 | 开启 |  | 比较完整路径，避免混淆不同父层下的同名子层。 |
| 检查同名块定义 | Check duplicate block names | 开关 | 开启 |  | 只列出重名，不合并定义。 |

**输出**：先分析文档，再清理未使用的资源，检查同名材质、图层和块定义。

**备注**：同名块定义只做检测。若同时勾选清理未使用块定义，未使用的定义仍可能被删除。
