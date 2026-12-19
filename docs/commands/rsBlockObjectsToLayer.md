# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBlockObjectsToLayer：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0381a0ad-b875-53f4-b53a-a3f2a4624ba8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0381a0ad-b875-53f4-b53a-a3f2a4624ba8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBlockObjectsToLayer · 块对象归层

> [rsMenu](./rsMenu) → **图层** → 块对象归层

[← 返回命令目录](/commands/)

**功能**：整理散落在多个层上的图块和内部构件。选择处理范围后，命令会连同嵌套成员一起归层，保留随层材质的外观。

**调用**：在 Rhino 命令行输入 `rsBlockObjectsToLayer`（打开设置窗口）

## 界面怎么用

这是两个窗户共用 Window-01 定义的例子。只选一扇窗时，仍要检查另一扇是否会受影响。

<ClientShot command file="rsBlockObjectsToLayer-zh.png" alt="rsBlockObjectsToLayer · 块对象归层" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在命令行选处理范围。除「全部图块」外，按提示点选模型空间里的图块实例。
2. 在图层列表中选目标层。查看确认窗口中的目标层、共享定义名和范围外实例数。
3. 范围正确再点「确认移动」，需要缩小范围时点「否，取消」。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 图块范围 | Block scope | 选项 | 运行时选择 | 全部图块、仅选中实例、同定义全部实例、所选图层全部图块 | 同定义适合统一门窗，按层适合整理一整层配景。 |

**输出**：匹配实例和关联的定义成员移入目标层。

**备注**：「仅选中实例」限制的是外层实例，内部定义仍可能共用。链接块和外部引用块不能按普通本地块完整归层。
