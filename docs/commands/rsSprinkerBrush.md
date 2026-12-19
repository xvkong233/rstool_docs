# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSprinkerBrush：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0b62d64c-63cf-5807-abdd-9b212cfd7f92.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0b62d64c-63cf-5807-abdd-9b212cfd7f92.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSprinkerBrush · 笔刷散布

> [rsMenu](./rsMenu) → **变动** → 笔刷散布

[← 返回命令目录](/commands/)

**功能**：沿园路刷一条灌木带，或给边坡局部补石头。可以边看预览边擦掉不合适的部分。

**调用**：在 Rhino 命令行输入 `rsSprinkerBrush`（打开设置窗口）

## 界面怎么用

图中笔刷半径 2，每次印章密度 10。先试短短一笔，再调大小和间距。

<ClientShot command file="rsSprinkerBrush-zh.png" alt="rsSprinkerBrush · 笔刷散布" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，在面板选择要散布的源物体，再选择承接笔刷的目标面。
2. 调整源物体权重、笔刷半径、每次印章密度，以及随机旋转和缩放。
3. 在目标上按住左键拖动刷涂；Ctrl+左键擦除本次散布预览。
4. 确认效果后按 Enter 才真正创建对象；Esc 放弃本次预览。

## 效果示例

![笔刷示意。沿蓝色带刷一笔，在轨迹附近形成一组散布点。](../assets/rsSprinkerBrush/example.svg)
*笔刷示意。沿蓝色带刷一笔，在轨迹附近形成一组散布点。*

## 参数

### 来源与笔刷

先决定刷什么、刷多大、刷多密，再开始刷。权重只改变源物体的出现倾向。

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 源物体权重 | sourceWeight | double | 各源物体当前值 | ≥0；总权重必须大于 0 | 决定被随机选中的相对机会，不代表精确数量。 |
| 笔刷半径 | radius | double | 首次自动估算，之后沿用 | 大于模型公差 | 使用文档长度单位，控制一次刷涂覆盖范围。 |
| 每印章密度 | density | int | 10；可沿用上次值 | 1–1000 | 每次印章尝试布置的数量；受间距等条件影响，实际可能更少。 |

### 随机变化与贴合

旋转、缩放和间距共同影响疏密；贴合目标法线适合斜坡，也要先确认源物体建模朝向。

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 随机旋转范围 | rotation | double | 沿用上次设置 | 0–360° | 为散布结果增加旋转变化。 |
| 最小 / 最大缩放 | scale | double | 沿用上次设置 | 0.01–1000000；最小值不大于最大值 | 均匀缩放倍率，不是模型长度。 |
| 最小间距 | minimumDistance | double | 沿用上次设置 | ≥0 | 限制布置点靠得太近；不等同于精确几何碰撞检测。 |
| 贴合目标法线 | alignToSurface | bool | 沿用上次设置 | 开启 / 关闭 | 控制源物体是否随目标面的方向调整朝向。 |
| 随机种子 | randomSeed | int | 沿用上次设置 | 整数 | 用于随机布置，刷涂路径和操作次数也会影响结果。 |

### 预览与确认

刷涂期间主要查看预览，确认后才创建对象；预览越精细，对复杂源模型的显示压力越大。

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 预览方式 | previewMode | list | 沿用上次设置 | 包围盒线框 / 物体线框 / 着色面预览 | 大模型先用包围盒预览更轻便。 |

**输出**：像刷画一样把多个源物体随机散布到曲面、网格或 SubD 上，适合植被、石块等局部布置。

**备注**：命令名确实是 rsSprinkerBrush，保留插件中的拼写。目标几何按选择时读取，修改源目标后应重新选择。成功提交后保存设置，创建结果可一次 Undo。

Ctrl+Z 可撤回上一笔刷涂或擦除。修改最小间距只影响新笔触，要把新间距用于现有预览，点「整理已有布置」，不满意可「撤回整理」。
