# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectByPrintWidth：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/29ae1332-901e-55ee-8f8f-cf49ca312b2b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/29ae1332-901e-55ee-8f8f-cf49ca312b2b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectByPrintWidth · 按打印宽度选择

> [rsMenu](./rsMenu) → **选择** → 按打印宽度选择

[← 返回命令目录](/commands/)

**功能**：出图前想一次找齐 0.25 mm 的线，可以按实际打印线宽筛选。对象跟随图层时，会按所在图层的打印线宽计算。

**调用**：在 Rhino 命令行输入 `rsSelectByPrintWidth`（打开设置窗口）

## 界面怎么用

列表按打印宽度分组。先看每行的数量，再选要检查的那一组。

<ClientShot command file="rsSelectByPrintWidth-zh.png" alt="rsSelectByPrintWidth · 按打印宽度选择" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，查看当前文档中可选对象用到的打印宽度。
2. 点选一个宽度，例如 0.25 mm，点「选择」。

## 效果示例

![示意图把三档打印线宽夸大显示。按中间档筛选，第二条和第五条线被选中。](../assets/rsSelectByPrintWidth/example.svg)
*示意图把三档打印线宽夸大显示。按中间档筛选，第二条和第五条线被选中。*

**输出**：匹配的对象替换当前选集。

**备注**：线宽以打印属性为准。屏幕上看起来一样粗的线，打印时可能分在不同组。
