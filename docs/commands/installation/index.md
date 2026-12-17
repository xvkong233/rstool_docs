# RSTool 2.0 安装与连接

<span id="rstool-2-0-体验版"></span>
<span id="运行要求"></span>

**运行要求**　64 位 Windows，已安装 **Rhino 8 SR20 及以上版本** 或 **Rhino 9**。

::: warning 安装或更新前，务必完全退出 Rhino，包括后台进程
保存文件并关闭所有 Rhino 窗口。按 `Ctrl + Shift + Esc` 打开任务管理器，点「详细信息」。如果还有 **Rhino.exe**，确认文件已保存后，逐个右键选择「结束任务」。
:::

<span id="安装完整体验包"></span>
<span id="安装客户端和插件"></span>

## 1. 下载安装包

登录 [RSTool 个人概览](https://user.rstoolarchi.com/app/personal/overview)，在 **RsTool App** 一栏点击 **下载最新版**。

<ClientShot file="installation-download.png" alt="个人概览页的 RsTool App 下载入口，右侧红框标出了「下载最新版」按钮" caption="点击图中红框里的「下载最新版」。" />

## 2. 安装 RSTool

确认 Rhino 已完全退出后，双击安装包，按提示完成安装。桌面上会出现 **RSTool 客户端** 的快捷方式。

## 3. 打开 Rhino

直接打开 Rhino，**RSTool 工具列会自动加载**，如下图所示。

<ClientShot file="installation-toolbar.png" alt="Rhino 9 界面中已加载的 RSTool 工具列和 RSTool 2.0_Compact 标签" caption="图中右上方是 RSTool 工具列，下方是紧凑版工具列。" />

<span id="登录、授权和连接"></span>

## 连接客户端

双击桌面上的 **RSTool 客户端** 并登录。在客户端右上角选中要操作的 Rhino 文件，就可以使用[客户端工具](/client/)了。

::: details 没看到工具列、连不上或提示未授权？
- **没看到工具列**　如果之前隐藏过工具列，在 Rhino 中输入 [`rsToolStart`](../rsToolStart) 恢复显示。如果找不到该命令，确认 Rhino 版本符合要求，完全退出 Rhino 后重新安装。
- **连不上或找不到文件**　在 Rhino 中打开目标文件，输入 [`rs2Connect`](../rs2Connect)，再回到客户端刷新并选择文件。输入 [`rs2Status`](../rs2Status) 可查看连接状态。
- **提示未授权**　在客户端打开「账号与授权 → 产品授权」，按提示绑定当前设备或刷新授权。
:::

::: details 使用旧版 RSTool 1.x？展开查看安装方法

**从网盘安装**　从[百度网盘](https://pan.baidu.com/s/5c6yJvAa5wCCh81eEZRsGRg)下载 `.yak` 文件，拖入 Rhino 窗口，按提示安装。

**从软件包管理器安装**　在 Rhino 中输入 `PackageManager`，在「线上」选项卡中搜索 `rstool`，选择 **RSTool** 并点击「安装」。如果提示重启，请先保存文件。

![在 Rhino 软件包管理器中搜索并安装 RSTool](../../assets/installation/rstool-package-manager.png)

**搜索不到 RSTool？** 先确认 Rhino 能联网，再检查 Windows 防火墙的「出站规则」中是否有阻止 Rhino 联网的规则。调整前记下原设置，只处理明确阻止 Rhino 的规则，保持防火墙开启。

![Windows 11 中检查 Rhino 防火墙出站规则的操作路径](../../assets/installation/windows-firewall-outbound-rules.png)

使用代理或 VPN 时，可参考[这篇文章](https://zhuanlan.zhihu.com/p/595993046)，让 Rhino 和 McNeel 的官网、授权及软件包服务走直连，避免影响下载和授权校验。

:::
