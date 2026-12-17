# <span class="rstool-command-icon rstool-command-icon--heading" title="rs2Status：右键点击 rs2Connect 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rs2Status · 检查连接状态

> 模块：辅助工具 / 连接与诊断

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rs2Connect](./rs2Connect) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：查看 RSTool 的连接状态、Rhino 实例、活动文档编号和日志位置。

**调用**：在 Rhino 命令行输入 `rs2Status`（命令行交互）

**交互流程**：

1. 在 Rhino 命令历史里查看返回信息。
2. 如提示正在初始化，等 Rhino 空闲后再查。若客户端未连接，先登录，再运行 [rs2Connect](./rs2Connect)。

**备注**：连接排查详见[安装与连接](./installation/)。
