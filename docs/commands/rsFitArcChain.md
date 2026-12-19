# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFitArcChain：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/593bb4c2-4e92-500d-9443-ed2230b625b8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/593bb4c2-4e92-500d-9443-ed2230b625b8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFitArcChain · 相切圆弧拟合

> [rsMenu](./rsMenu) → **曲线** → 相切圆弧拟合

[← 返回命令目录](/commands/)

**功能**：把自由曲线换成顺着原轮廓衔接的圆弧和直线。比如做弧形幕墙，可以先限定段数看接缝，再按加工要求控制半径和偏差。

**调用**：在 Rhino 命令行输入 `rsFitArcChain`（打开设置窗口）

## 界面怎么用

下图用同一条曲线演示两种做法。第一张控制段数，第二张限制偏差、把半径约束到两位小数，并开启半径标注。

<ClientShot command file="rsFitArcChain-zh.png" alt="rsFitArcChain · 相切圆弧拟合" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一条或多条曲线。先想好要控制接缝数量、单段长度，还是与原轮廓的最大偏差。
2. 选对应模式填数值，点「更新预览」。从绿到红表示偏差逐渐增大，白点是相切接缝，红线标出偏差最大的位置。
3. 在下方核对实际段长和偏差。有加工要求时再选半径精度、端点和标注选项，更新预览后点「生成」。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 指定段数 | Segments per curve | 数值 | 6 | 开放 2–64，闭合 3–64 | 按每条曲线分别计算，转弯急的地方可能分得更密。 |
| 最短／最长段长 | Minimum / maximum length | 数值 | 按选线长度估算 | 正数，最长不小于最短 | 约束每一段的长度，适合限定加工尺寸。 |
| 目标最大偏差 | Target maximum deviation | 数值 | 随选线估算 | 大于 0 | 优先控制离原线最远处的距离。 |
| 半径精度 | Radius precision | 选项 | 不限精度 | 不限或 0–8 位小数 | 约束模型单位下的实际圆弧半径。 |
| 固定开放曲线端点 | Fix open endpoints | 选项 | 开启 | 限制半径时 | 条件冲突时，首尾圆弧可放宽半径限制来保持端点。 |
| 标注圆弧半径 | Dimension arc radii | 选项 | 关闭 | 开或关 | 只给圆弧段标半径。 |

**输出**：保留输入，新增拟合曲线和可选的半径标注。

**备注**：若找不到满足要求的结果，先取消半径精度限制再预览。仍然不合适时，尝试增加段数或放宽段长范围。
