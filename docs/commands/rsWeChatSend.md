# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWeChatSend：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b527c43f-589c-526e-953e-6962b4538a62.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b527c43f-589c-526e-953e-6962b4538a62.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWeChatSend · 微信发送提醒

> [rsMenu](./rsMenu) → **辅助** → 微信发送提醒

[← 返回命令目录](/commands/)

**功能**：给自己设一个微信发送提醒。到点可以打开微信，消息仍由你核对并手动发送。

**调用**：在 Rhino 命令行输入 `rsWeChatSend`（打开设置窗口）

## 界面怎么用

截图时间仅作示例。退出 Rhino 会取消计划，到点前请保持 Rhino 运行。

<ClientShot command file="rsWeChatSend-zh.png" alt="rsWeChatSend · 微信发送提醒" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择日期和时间，检查倒计时。需要时勾选「到时同时打开微信」。
2. 点「设置计划」。如需取消，再次打开窗口，选择「取消现有计划」。
3. 收到提醒后，核对收件人和内容，再手动发送。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 提醒时间 | Reminder time | 日期时间 |  |  | 使用本机日期及时、分、秒。 |
| 同时打开微信 | Open WeChat | 开关 | 关闭 |  | 默认只提醒。启用后到时打开微信，仍需手动发送。 |

**输出**：按本机时间提醒你发消息，可同时打开微信。收件人和发送操作由你确认。

**备注**：2.0 不会替你按回车。等待期间系统和屏幕会保持唤醒，退出 Rhino 会取消计划。
