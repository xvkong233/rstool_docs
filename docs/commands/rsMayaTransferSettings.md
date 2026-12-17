# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMayaTransferSettings：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMayaTransferSettings · Rhino-Maya 传输设置

> 模块：辅助工具 / 导入导出

[← 返回命令目录](/commands/)

**功能**：为从 Maya 接收的模型设置朝向、单位换算和 SubD 的导入方式。

**调用**：在 Rhino 命令行输入 `rsMayaTransferSettings`（打开设置窗口）

**交互流程**：

1. 按模型用途选择导入方式，再核对坐标轴与单位。
2. 点「应用」保存并继续调整，或「保存并关闭」。改为细分网格后请从 Maya 重新发送。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 轴向与单位 | Up axis and units | 选项 |  |  | 按源 Up Axis 转换朝向，按来源单位换算到当前 Rhino 单位。 |
| SubD 导入方式 | SubD import | 选项 |  |  | 想继续调控制点可保留 SubD。细分网格优先保持 Maya 外形，只导入控制网格则保留粗模。 |
| 细分级别 | Subdivision level | 选项 |  | 1–4 | 级别越高，生成的网格面数越多。 |
| 软锐边与硬锐边阈值 | Creases | 选项 |  | 0.01–100 | 软锐边可以忽略、用原生权重或全部按硬锐边导入。阈值用于区分硬锐边。 |

**备注**：「取消」只放弃上次应用之后的修改。
