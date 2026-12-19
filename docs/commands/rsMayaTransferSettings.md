# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMayaTransferSettings：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/34f12816-446c-5d54-af70-b9efdb19b2b2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMayaTransferSettings · Rhino-Maya传输设置

> [rsMenu](./rsMenu) → **SubD 辅助** → Rhino-Maya传输设置

[← 返回命令目录](/commands/)

**功能**：设置 Rhino 收到 Maya 模型时如何处理朝向、尺寸和折痕。要接着改控制点，选保留 SubD。想尽量还原 Maya 的平滑外观，选细分网格。

**调用**：在 Rhino 命令行输入 `rsMayaTransferSettings`（打开设置窗口）

## 界面怎么用

从上到下先处理坐标和单位，再选择几何类型。下方说明会随导入方式变化。

<ClientShot command file="rsMayaTransferSettings-zh.png" alt="rsMayaTransferSettings · Rhino-Maya传输设置" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 核对 Maya 场景的向上轴和实际单位。通常保留上面两项自动换算。
2. 选择保留 Rhino SubD、转换为细分网格或仅导入控制网格。选细分网格时再调细分级别。
3. 点「应用」保存并继续调整，或「保存并关闭」。改成细分网格后重新从 Maya 发送。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 细分级别 | Subdivision level | 数值 | 2 | 1–4 | 级别高时面数增加。 |
| 软锐边 | Soft creases | 选项 | 原生加权锐边 | 忽略、加权、全部映射为 Crease | 保留 SubD 时决定较柔和的折痕如何显示。 |
| 硬锐边阈值 | Hard threshold | 数值 | 9.5 | 0.01–100 | 达到阈值的锐边按硬折痕处理。 |

**输出**：保存后续自动接收使用的设置，已导入的模型保持原状。

**备注**：细分网格由 Maya 计算，进入 Rhino 后是普通网格。取消只放弃上次应用之后的修改。
