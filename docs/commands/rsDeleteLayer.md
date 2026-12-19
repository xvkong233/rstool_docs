# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDeleteLayer：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d414aa18-52b9-5abc-9e85-5282e23b1312.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d414aa18-52b9-5abc-9e85-5282e23b1312.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDeleteLayer · 删除图层

> [rsMenu](./rsMenu) → **图层** → 删除图层

[← 返回命令目录](/commands/)

**功能**：批量删除不再需要的图层和子层。图层内如果有共享块的定义成员，其他层上的实例也可能一起删除。

**调用**：在 Rhino 命令行输入 `rsDeleteLayer`（打开设置窗口）

## 界面怎么用

示例只选了 Study 层，确认窗口却列出了 Window-01。先看清哪些定义和层外实例会被删除，再决定是否继续。

<ClientShot command file="rsDeleteLayer-zh.png" alt="rsDeleteLayer · 删除图层" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在图层列表中选择待删除的层。选择父层会包含它下面的全部子层。
2. 逐项核对确认窗口中的图层路径、对象数、块定义名和层外实例数。当前层在范围内时，还要看将切换或新建的图层。
3. 发现需要保留的内容就取消。确认无误后点「确认删除」。

**输出**：删除列出的图层、对象和关联块定义。需要恢复时可在 Rhino 中撤销这次操作。

**备注**：只想暂时隐藏时，用 [rsCloseObjLayer](./rsCloseObjLayer)。遇到外部引用或范围外的嵌套依赖，先检查引用关系。
