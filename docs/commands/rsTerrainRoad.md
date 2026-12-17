# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainRoad：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c794c05e-9ac3-500c-8967-0ab98d0f4612.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c794c05e-9ac3-500c-8967-0ab98d0f4612.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainRoad · 地形道路

> 模块：建筑 / 道路

[← 返回命令目录](/commands/)

**功能**：在地形网格上沿路线布置道路、路口和边坡，可贴地或调整纵坡。

**调用**：在 Rhino 命令行输入 `rsTerrainRoad`（打开设置窗口）

**交互流程**：

1. 在“道路与地形”页选一个可编辑的 Mesh 地形，再选一条或多条开放路线。为各条路线检查或调整路幅。
2. 选择“随地形（横向水平）”或“限坡修整”。前者随路中心的地形高程起伏，保持横断面水平。需要限制纵坡、设置路拱和边坡时，使用“限坡修整”。
3. 在“弯道与附属”页按需要调整转弯、路口及附属设施。先从俯视和剖面检查快速规划预览。
4. 点“生成地形道路”重新进行完整计算。若有接缝或边坡问题，按提示调整路线或参数，再生成。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 路幅 | Road width | 选项 |  |  | 多条路线可以分别设宽度，例如主路和步道。 |
| 道路高程 | Road elevation | 选项 |  | 随地形、限坡修整 | 随地形按路线中心取高程，横断面保持水平。要控制纵坡、路拱和边坡时用限坡修整。 |

**输出**：生成道路和相应地形网格，可按设置生成路肩、挖填坡、标线和护栏。原地形保留并隐藏，可用 Rhino 撤销。

**备注**：路线需要落在地形覆盖范围中，同层路口通过路线相交或端点接合建立。有悬挑或上下叠层的地形需先整理成同一 XY 位置只有一个高程的网格。快速预览用于核对布局与纵坡，地形接缝和边坡要等正式生成才校验。

要估算修路前后的挖填量，可用 [rsTerrainBalance](./rsTerrainBalance) 对比两版地形。
