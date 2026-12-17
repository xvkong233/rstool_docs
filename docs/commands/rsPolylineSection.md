# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPolylineSection：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/792079b5-ce85-5645-a776-da2a23504100.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/792079b5-ce85-5645-a776-da2a23504100.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPolylineSection · 折线剖切

> 模块：视图出图 / 标注出图

[← 返回命令目录](/commands/)

**功能**：生成折线剖切

![折线剖切的设置面板与视口剖切效果](../assets/rsPolylineSection/image1.jpg)
*在视口检查剖切效果，并在面板调整剖面方向、深度、填充和折点。*

**调用**：在 Rhino 命令行输入 `rsPolylineSection`（打开设置窗口）

**交互流程**：

1. 点击“新建剖面”拾取折线，或者用“从曲线新建”选择已有的水平开放曲线。
2. 在观察侧拾一点，确定观察方向和剖切深度。按需要修改编号、方向、填充和端部符号。
3. 用“拾取剖面”从视口选择已有剖面线或端部符号，然后调整其位置、折点和其他设置。

**备注**：折线剖切允许沿弯折路线控制模型显示。多个剖面和各视口的活动状态可用 [rsSectionPositionPanel](/commands/rsSectionPositionPanel) 管理。以只读方式打开 3dm 后也可在当前会话中绘制、编辑剖面，需要保存时另存为可写文件。
