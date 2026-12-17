# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHotbox：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHotbox · Hotbox 热盒

> 模块：辅助工具 / 系统工具

[← 返回命令目录](/commands/)

**功能**：在 Rhino 活动视口内围绕鼠标位置呼出径向命令菜单（默认轻点 Ctrl 触发），点击/数字键选择对应方向槽或子环命令后执行；再次触发或 Esc/右键关闭

![早期版本的热盒示例。悬停在「网格」方向可展开子菜单，当前布局取决于所选方案。](../assets/rsHotbox/image1.png)
*早期版本的热盒示例。悬停在「网格」方向可展开子菜单，当前布局取决于所选方案。*

**调用**：在 Rhino 命令行输入 `rsHotbox`（命令行交互）

**交互流程**：

1. 默认轻点 Ctrl 呼出热盒（可在设置中改为其他触发方式）
2. 热盒围绕鼠标位置显示 8 个方向槽位，悬停子环槽位自动展开子命令
3. 点击命令槽执行命令；点击中心切换方案，深层子环时点击中心返回上一层
4. 打开热盒后可按数字键 1-8 快速选择命令，回车执行，Esc 关闭
5. 再次运行 rsHotbox 或按 Esc / 鼠标右键关闭热盒

**备注**：在 [rsHotboxSettings](./rsHotboxSettings) 里可以改触发键、菜单样式和方案，也可以选择是否在执行前取消当前 Rhino 命令。
