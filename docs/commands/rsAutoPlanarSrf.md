# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoPlanarSrf：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3837080f-034d-5a02-b232-be07ba3deeec.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3837080f-034d-5a02-b232-be07ba3deeec.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoPlanarSrf · 一键封面

> 模块：几何 / 曲面

[← 返回命令目录](/commands/)

**功能**：从相交、嵌套或有小缝的平面线稿中识别围合区域，点选需要的部分，一次生成独立平面。

**调用**：在 Rhino 命令行输入 `rsAutoPlanarSrf`（命令行交互）

**交互流程**：

1. 选中线稿。彩色区域默认全选，橙线表示自动补缝，红色感叹号提示未解决的问题。
2. 单击区域内部切换取舍。例如两个套在一起的矩形，点掉中心区域，就能留出一个洞。
3. 漏面时先检查补缝距离，必要时进入局部修线。重新计算后会再次全选，请复查要留空的位置。
4. 按 Enter 在当前图层生成独立平面，Esc 取消封面。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 最大补缝距离 | MaxGap | 长度 | 首次为绝对公差的 10 倍 |  | 以模型绝对公差为下限。过大可能封住原本想留的缝。 |
| 局部修线 | EditCurves | 操作 |  |  | 悬停查看线头修复方案，单击确认。按 Enter 或 Esc 返回封面预览。 |

**备注**：自动补缝只在计算副本上进行。手动确认的修线会修改原线，取消封面后仍保留，可单独撤销。
