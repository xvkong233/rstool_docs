# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectHathByName：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/00dff0ce-63b4-5b9f-b950-1b5256bd019e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/00dff0ce-63b4-5b9f-b950-1b5256bd019e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectHathByName · 按名称选择填充

> [rsMenu](./rsMenu) → **选择** → 按名称选择填充

[← 返回命令目录](/commands/)

**功能**：想批量调整砖墙或混凝土填充时，按图案名一次选中同类填充，省去逐个点选。

**调用**：在 Rhino 命令行输入 `rsSelectHathByName`（打开设置窗口）

## 界面怎么用

列表使用填充图案的名字。图里的 Brick、Concrete 和 Glass 是示例文档中用到的三种图案。

<ClientShot command file="rsSelectHathByName-zh.png" alt="rsSelectHathByName · 按名称选择填充" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，从列表中找图案名称，核对括号里的数量。
2. 选择一行，点「选择」，在 Rhino 属性面板统一调整填充。

## 效果示例

![示意图中上、下两块使用同一图案，一次选中。中间的填充使用另一种图案。](../assets/rsSelectHathByName/example.svg)
*示意图中上、下两块使用同一图案，一次选中。中间的填充使用另一种图案。*

**输出**：所有可选择的同名图案填充替换原选集。

**备注**：图案名按完整名称区分大小写。对象名和图层名不参与匹配。
