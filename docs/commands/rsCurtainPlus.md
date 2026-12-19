# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCurtainPlus：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d22d423c-fd3b-52db-afde-8d523b8c674d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d22d423c-fd3b-52db-afde-8d523b8c674d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCurtainPlus · 幕墙 Plus

> [rsMenu](./rsMenu) → **建筑** → 幕墙 Plus

[← 返回命令目录](/commands/)

**功能**：已经建好折面或多重曲面时，用这些面和分格线生成幕墙。沿平面路径直接画幕墙，请用 rsCurtain。

**调用**：在 Rhino 命令行输入 `rsCurtainPlus`（打开设置窗口）

## 界面怎么用

图中是简易模式。已经有折面和分格线时，从选基面开始。想让主框和次框用不同截面，再切到精细模式。

<ClientShot command file="rsCurtainPlus-zh.png" alt="rsCurtainPlus · 幕墙 Plus" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一个或多个开放基面，再选贴在面上的一级竖挺线。
2. 简易模式统一设置宽度和厚度。需要二级竖挺时切到精细模式，再选二级线。
3. 需要收边时勾选生成外边框。精细模式可分别调外框和两级竖挺的截面、扣盖尺寸。
4. 检查预览，确认后生成。面外的线段会跳过，遇到漏掉的分格先看线是否贴在基面上。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 模式 | Mode | 选项 | 简易 | 简易 / 精细 | 精细模式可以分别设置各级截面。 |
| 生成外边框 | Outer border | 选项 | 关闭 | 开 / 关 | 需要外围框时勾选，精细模式可单独调尺寸。 |
| 宽度 | Width | double | 40 mm | 正值，须满足模型公差 | 按模型单位输入。 |
| 厚度 | Depth | double | 300 mm | 正值，须满足模型公差 | 按模型单位输入。 |
| 扣盖宽 | CapW | double | 40 mm | 正值，须满足模型公差 | 精细模式下调整扣盖。按模型单位输入。 |
| 扣盖厚 | CapD | double | 40 mm | 正值，须满足模型公差 | 精细模式下调整扣盖。按模型单位输入。 |

**输出**：基于基础 Brep 与竖挺线生成幕墙（支持简易 / 精细模式与折角构件）

**备注**：G0 折边自动生成折角构件；精细模式下外框/一级/二级各有独立宽、厚、扣盖宽、扣盖厚
