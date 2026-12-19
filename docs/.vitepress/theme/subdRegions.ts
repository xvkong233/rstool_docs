import type { Region } from './studioRegions'
export const subdTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {}
export const subdRegions: Record<string, Region[]> = {
  rsMoveAlongNormal: [
    {
      box: [5, 20, 39, 54],
      pin: [19, 37],
      zh: [
        '选控制点',
        '橙色点会移动，两端深色点保持原位。这里用剖面表示控制网。'
      ],
      en: [
        'Pick control points',
        'Orange points move and the dark endpoints stay fixed. This is a section through the cage.'
      ]
    },
    {
      box: [10, 15, 29, 31],
      pin: [32, 22],
      zh: ['各自沿法线', '绿色箭头指示每个点的方向。弯曲处的箭头不平行。'],
      en: [
        'Local normals',
        'Green arrows give the direction at each point. They diverge along the bend.'
      ]
    },
    {
      box: [56, 14, 40, 59],
      pin: [76, 31],
      zh: [
        '移动相同距离',
        '右边各点沿不同方向移动相同距离，局部轮廓向外鼓起。'
      ],
      en: [
        'One distance',
        'Each selected point travels the same distance along its own normal, pushing out the profile.'
      ]
    }
  ],
  rsSelectSubDEdgeDirection: [
    {
      box: [20, 41, 9, 18],
      pin: [25, 50],
      zh: ['起始边', '只选中间一小段横边，作为整个区域的方向参照。'],
      en: ['Seed edge', 'One short horizontal edge establishes the direction.']
    },
    {
      box: [59, 16, 33, 67],
      pin: [68, 28],
      zh: [
        '同向边',
        '通过相邻四边面推算方向。结果覆盖多排边，适合一起调整折痕。'
      ],
      en: [
        'Matching direction',
        'Direction propagates through adjacent quads. Several rows are ready for crease edits.'
      ]
    },
    {
      box: [59, 48, 33, 35],
      pin: [85, 66],
      zh: ['另一方向', '竖向边没有入选。需要另一组时换竖边作为起点。'],
      en: [
        'Other direction',
        'Vertical edges stay unselected. Start with a vertical edge to select those instead.'
      ]
    }
  ],
  rsCircularizeSubD: [
    {
      box: [5, 19, 39, 62],
      pin: [19, 28],
      zh: ['原始控制环', '左侧是八个点围成的不规则闭合轮廓，边环没有分叉。'],
      en: ['Input loop', 'Eight points form a closed loop without branches.']
    },
    {
      box: [57, 14, 35, 73],
      pin: [66, 26],
      zh: ['拟合圆周', '右图根据本例的实际计算结果绘制，虚线表示圆周位置。'],
      en: [
        'Fitted circle',
        'The right side plots the solver output. The dashed circle is a guide.'
      ]
    },
    {
      box: [59, 46, 32, 43],
      pin: [87, 66],
      zh: [
        '检查控制网',
        '点数仍是八个。圆周上的点之间由控制边连接，光滑表面要切回细分显示检查。'
      ],
      en: [
        'Inspect the cage',
        'The eight points remain connected by straight control edges. Check the smooth result in subdivision display.'
      ]
    }
  ],
  rsCopyMayaToRhino: [
    {
      box: [5, 9, 39, 62],
      pin: [23, 30],
      zh: ['发送端', '例子里的 Maya 场景向上轴是 Y，模型数值以厘米表示。'],
      en: [
        'Sender',
        'This example uses Y up in Maya with dimensions in centimeters.'
      ]
    },
    {
      box: [56, 9, 40, 62],
      pin: [63, 37],
      zh: ['接收端', '启用向上轴换算后，墙竖直的方向对应 Rhino 的 Z 轴。'],
      en: [
        'Receiver',
        'With axis conversion enabled, vertical in this example maps to Rhino Z.'
      ]
    },
    {
      box: [57, 71, 39, 17],
      pin: [84, 79],
      zh: ['核对尺寸', '同一构件的 200 cm 换算到毫米文档应为 2,000 mm。'],
      en: [
        'Check size',
        'A 200 cm dimension should measure 2,000 mm in a millimeter document.'
      ]
    }
  ],
  rsSendToMaya: [
    {
      box: [6, 11, 37, 58],
      pin: [28, 33],
      zh: ['只发模型', '预选几何后运行。若提示发送内容，直接回车采用仅模型。'],
      en: [
        'Model only',
        'Preselect geometry. Press Enter at the content prompt to send the model alone.'
      ]
    },
    {
      box: [6, 69, 37, 21],
      pin: [19, 78],
      zh: ['同步命名视图', '有命名视图时可在发送模型的同时选一个视图编号。'],
      en: [
        'Include a named view',
        'If named views exist, choose one by number to transfer with the model.'
      ]
    },
    {
      box: [56, 12, 40, 77],
      pin: [81, 62],
      zh: [
        '在 Maya 检查',
        '核对模型和相机。没有在线的 Maya 时，检查 Rhino 命令行是否提示已排队。'
      ],
      en: [
        'Inspect in Maya',
        'Check geometry and camera. If Maya is offline, check the Rhino command line for a queued transfer.'
      ]
    }
  ],
  rsMayaTransferSettings: [
    {
      box: [2, 2, 95, 15],
      pin: [42, 10],
      zh: [
        '方向和单位',
        '模型躺倒时检查向上轴。尺寸差十倍或百倍时检查场景单位。'
      ],
      en: [
        'Axes and units',
        'Check the up axis for sideways models and units for scale mismatches.'
      ]
    },
    {
      box: [2, 17, 95, 10],
      pin: [62, 21],
      zh: [
        'SubD 导入方式',
        '继续编辑用 Rhino SubD，强调 Maya 平滑外形时用细分网格，检查粗模时用控制网格。'
      ],
      en: [
        'SubD import',
        'Keep Rhino SubD for editing, use a subdivided mesh for the Maya shape or choose the control mesh for the cage.'
      ]
    },
    {
      box: [2, 27, 95, 7],
      pin: [77, 30],
      zh: [
        '细分级别',
        '选细分网格后再调级别。先用 2 看效果，级别越高面数越多。'
      ],
      en: [
        'Subdivision level',
        'Choose subdivided mesh first. Start at 2 and increase it only if needed.'
      ]
    },
    {
      box: [2, 34, 95, 17],
      pin: [47, 43],
      zh: [
        '软锐边和硬锐边',
        '决定较柔和的折痕如何导入，达到阈值的边按硬折痕处理。'
      ],
      en: [
        'Crease settings',
        'Choose the soft crease behavior. Edges at or above the threshold become hard creases.'
      ]
    },
    {
      box: [2, 80.8, 75, 8.6],
      pin: [36, 85.1],
      zh: [
        '保存设置',
        '应用会保存并留在窗口。改用细分网格后，需要从 Maya 重新发送模型。'
      ],
      en: [
        'Save',
        'Apply saves without closing. Resend from Maya after switching to subdivided mesh.'
      ]
    }
  ]
}
