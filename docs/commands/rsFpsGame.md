# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFpsGame：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/09c53ef8-2002-5b74-8a73-14c70941702c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/09c53ef8-2002-5b74-8a73-14c70941702c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFpsGame · FPS 反应测试

> 模块：趣味 / 互动娱乐

[← 返回命令目录](/commands/)

**功能**：进入 FPS 反应速度测试模式（在视口中点击出现的目标）

**调用**：在 Rhino 命令行输入 `rsFpsGame`（打开设置窗口）

**交互流程**：

1. 命令行输入 rsFpsGame
2. 打开 FPS 游戏设置窗口
3. 设置游戏时长与鼠标灵敏度
4. 点击 开始游戏 进入测试

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 游戏时长 | Duration | integer | 30 | 10~120（步进 5） | 游戏持续秒数，<5 时回退为 30 |
| 鼠标灵敏度 | MouseSensitivity | double | 0.5 | 0.1~3.0 | 鼠标灵敏度，过低（<0.05）回退为 0.5 |

**备注**：游戏运行中再次运行 rsFpsGame 会被拒绝，需先退出当前游戏

回到启动测试的视口按 Esc 退出，结束后再使用通常的视口操作。
