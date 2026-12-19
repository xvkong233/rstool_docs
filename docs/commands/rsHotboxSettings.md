# <span class="rstool-command-icon rstool-command-icon--heading" title="rsHotboxSettings：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/309b50c9-353f-5060-bbae-259a91413d1e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsHotboxSettings · Hotbox 热盒设置

> [rsMenu](./rsMenu) → **辅助** → Hotbox 热盒设置

[← 返回命令目录](/commands/)

**功能**：把建模和出图分别存成一套热盒方案，安排常用命令的位置，并设置怎么呼出菜单。

**调用**：在 Rhino 命令行输入 `rsHotboxSettings`（打开设置窗口）

## 界面怎么用

「通用」决定如何触发，「布局与命令」决定打开后看到什么。

<ClientShot command file="rsHotboxSettings-zh.png" alt="rsHotboxSettings · Hotbox 热盒设置" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 「通用」里启用监听并录入按键，选择触发方式、长按阈值与外观。
2. 在「布局与命令」选择方案，设置菜单样式。选中方向槽位，从命令库分配命令、宏或子环。
3. 切换样式只改草稿。点「应用」再去活动视口试用。关闭前可保存、放弃或继续编辑。

## 效果示例

![旧版布局示意。2.0 在「布局与命令」里分配槽位。](../assets/rsHotboxSettings/image1.png)
*旧版布局示意。2.0 在「布局与命令」里分配槽位。*

![旧版按键设置示意。2.0 在「通用」里设置触发方式。](../assets/rsHotboxSettings/image2.png)
*旧版按键设置示意。2.0 在「通用」里设置触发方式。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 触发方式 | Activation | 选项 | 以当前设置为准 | 轻点 / 长按 / 组合键 / 立即呼出 / 松开执行 | 轻点和按住松开是两种不同操作。 |
| 长按阈值 | HoldMilliseconds | integer | 180 | 120-600 | 短按/长按模式判定为长按的毫秒数 |
| 轻点上限 | TapMilliseconds | integer | 250 | 120-500 | 轻点修饰键模式判定为轻点的毫秒数 |
| 外观主题 | ThemeMode | list | 跟随 Rhino 主题 | 跟随 Rhino 主题 / 始终深色 / 始终浅色 | 热盒面板配色 |

**输出**：设置热盒按键、触发时机、外观和不同方案的菜单内容。

**备注**：可以把建模和出图分别存成两套方案。例如在建模方案里把一个主方向留给墙体，出图方案的同一位置放标注。

在「布局与命令」里选择「横向按钮」或「竖向下拉菜单」。主环有 8 个方向，每个位置都能分配命令、宏或子环。先选位置，再搜索命令。编辑子环时，用「加入当前子项」添加命令。子菜单最多放 32 项，还能再嵌套一层。

方案支持导入、导出。改完点「应用」保存，回到 Rhino 视口试用。
