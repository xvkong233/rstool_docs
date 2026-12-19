# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPolylineSection：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/792079b5-ce85-5645-a776-da2a23504100.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/792079b5-ce85-5645-a776-da2a23504100.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPolylineSection · 折线剖切

> [rsMenu](./rsMenu) → **出图** → 折线剖切

[← 返回命令目录](/commands/)

**功能**：沿一条有转折的路线剖开模型，在同一剖面里看错开的楼梯间和中庭。

**调用**：在 Rhino 命令行输入 `rsPolylineSection`（打开设置窗口）

## 界面怎么用

先从下方新建剖面，再回到上方调整深度、方向和填充。

<ClientShot command file="rsPolylineSection-zh.png" alt="rsPolylineSection · 折线剖切" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「新建剖面」画折线，或用「从曲线新建」选一条水平开放曲线。
2. 在观察侧取点确定方向和深度，勾选在当前视口启用。
3. 要让剖切线穿过另一个房间，可增删折点，再点「对齐视图」检查。

## 效果示例

![折线剖切的设置面板与视口剖切效果](../assets/rsPolylineSection/image1.jpg)
*在视口检查剖切效果，并在面板调整剖面方向、深度、填充和折点。*

**输出**：生成折线剖切

**备注**：折线剖切允许沿弯折路线控制模型显示。多个剖面和各视口的活动状态可用 [rsSectionPositionPanel](/commands/rsSectionPositionPanel) 管理。以只读方式打开 3dm 后也可在当前会话中绘制、编辑剖面，需要保存时另存为可写文件。
