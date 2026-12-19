import type { Region } from './studioRegions'

function area(
  top: number,
  bottom: number,
  zh: Region['zh'],
  en: Region['en'],
  left = 2,
  width = 92
): Region {
  return {
    box: [left, top, width, bottom - top],
    pin: [left + width * 0.87, (top + bottom) / 2],
    zh,
    en
  }
}

const fadingStair: Region[] = [
  area(
    3,
    16,
    ['踏步数', '先保留 12 级观察整体形态，再按需要调整疏密。'],
    ['Steps', 'Start with 12 and check the form before changing the density.']
  ),
  area(
    16,
    36,
    [
      '渐变位置',
      '左、中、右分别对应 0、0.5、1。想靠近左侧又不贴边，可以试 0.25。'
    ],
    [
      'Fade position',
      'Left, centre and right are 0, 0.5 and 1. Try 0.25 for a point near the left.'
    ]
  ),
  area(
    37,
    73,
    ['预览状态', '橙色几何是临时预览，可以转动 Rhino 视图检查两端。'],
    [
      'Status',
      'The orange geometry is temporary. Orbit the Rhino view to inspect both ends.'
    ]
  ),
  area(
    74,
    88,
    ['生成', '等预览完成、按钮可用后再点生成，把结果写入文档。'],
    [
      'Generate',
      'Wait for the preview to finish and the button to become available, then commit the result.'
    ],
    20,
    53
  )
]

export const architectureRegions: Record<string, Region[]> = {
  rsDiscreteCity: [
    area(
      1,
      16,
      [
        '示例预设',
        '选花园社区等示例，再点预览预设。想继续原有方案时点返回原项目。'
      ],
      [
        'Presets',
        'Choose a scene and preview it. Return to the project to continue your own scheme.'
      ]
    ),
    area(
      17,
      21,
      [
        '四个页签',
        '场地控制可放范围，模块定义构件，规则约束拼接，方案用来比较结果。'
      ],
      [
        'Tabs',
        'Define the site, prepare modules, set connection rules and compare solutions.'
      ],
      2,
      34
    ),
    area(
      22,
      32,
      ['场地边界', '拾取水平闭合轮廓。庭院或保留区域可加为内洞或禁建区。'],
      [
        'Site limits',
        'Pick a closed horizontal outline and exclude courtyards or protected zones.'
      ]
    ),
    area(
      32,
      44,
      [
        '网格和层数',
        'X、Y 控制平面单元，Z 是竖向单元高度。图中每格为 6 × 6 × 3 米。'
      ],
      [
        'Grid',
        'X and Y set the footprint. Z sets the vertical increment. The example uses 6 × 6 × 3 m cells.'
      ]
    ),
    area(
      44,
      60,
      ['步道和入口', '可让工具自动连接步行骨架，也能指定引导步道和入口点。'],
      [
        'Paths',
        'Connect pedestrian routes automatically or supply guide paths and entrance points.'
      ]
    ),
    area(
      60,
      82,
      [
        '分区限高',
        '填写分区名称和允许层数，再加分区边界。例如沿街一侧可单独限高。'
      ],
      [
        'Zones',
        'Name the zone, set a level limit and add its boundary. Use this for a lower street frontage.'
      ]
    ),
    area(
      82,
      88,
      ['检查场地', '先预览网格和步道，确认范围、朝向及出入口位置。'],
      [
        'Validate',
        'Preview the grid and paths to check boundaries, orientation and access.'
      ]
    ),
    area(
      88,
      96,
      [
        '生成与写入',
        '换种子可以试另一种排法。确定方案后点写入 Rhino 才会创建块实例。'
      ],
      [
        'Generate and bake',
        'Try another seed for a different arrangement. Bake to Rhino creates the block instances.'
      ]
    )
  ],
  rsWall: [
    area(
      0,
      14,
      [
        '用途和路径',
        '画平面选二维，建模型选三维。已有线稿可拾取曲线或批量转墙。'
      ],
      [
        'Output and path',
        'Choose 2D for plans or 3D for a model. Pick one existing curve or convert several.'
      ]
    ),
    area(
      18,
      29,
      ['墙厚和墙高', '按框旁的单位输入。图中单位是米，200 毫米厚的墙填 0.2。'],
      [
        'Dimensions',
        'Check the unit beside each field. In metres, enter 0.2 for a 200 mm wall.'
      ]
    ),
    area(
      29,
      43,
      [
        '绘制基线',
        '沿轴线画用中心。沿外缘画用左侧或右侧，偏移可以让墙退开一段距离。'
      ],
      [
        'Baseline',
        'Use Center on a grid line or Left or Right along an edge. Offset sets a setback.'
      ]
    ),
    area(
      43,
      63,
      ['常用墙厚', '按毫米标注的预设可以直接点选，输入框会换算成模型单位。'],
      [
        'Thickness presets',
        'Choose a millimetre preset to populate the field in model units.'
      ]
    ),
    area(
      65,
      74,
      ['底标高', '检查墙脚所在高度。分层建模时注意当前工作平面。'],
      [
        'Base elevation',
        'Check the wall base against the working plane for this storey.'
      ]
    ),
    area(
      75,
      84,
      ['自由洞口', '布尔开洞会删除成功参与切割的实体。需要保留原件时先复制。'],
      [
        'Custom cuts',
        'Copy any solids you need to keep. Successful cutters are deleted.'
      ]
    ),
    area(
      89,
      95,
      ['另起一段', '重新起点可以断开当前路径，再接着画另一堵墙。'],
      [
        'New start',
        'End the current path and start a separate wall without closing the panel.'
      ]
    )
  ],
  rsDoor: [
    area(
      0,
      7,
      ['绘制用途', '自动跟随鼠标指向的墙。平面与模型重叠时，指定二维或三维。'],
      [
        'Output',
        'Auto follows the wall under the pointer. Set 2D or 3D explicitly when they overlap.'
      ]
    ),
    area(
      9,
      23,
      [
        '门型与门扇',
        '先选单开、双开等门型。放在幕墙上时，检查门扇样式以及是否按分格定位。'
      ],
      [
        'Door and leaf',
        'Choose a door type. On a curtain wall, check the leaf style and bay alignment.'
      ]
    ),
    area(
      23,
      38,
      ['净宽', '常用宽度按钮以毫米标注，也能在上方直接输入门宽。'],
      [
        'Clear width',
        'Choose a millimetre preset or type the width in the field above.'
      ]
    ),
    area(
      39,
      56,
      [
        '沿墙定位',
        '垛宽控制洞边到墙端的距离。要给门中心定位，改选距起点或距终点。'
      ],
      [
        'Position',
        'Pier measures to the opening edge. Use Start or End to position the opening centre.'
      ]
    ),
    area(
      58,
      81,
      [
        '三维尺寸',
        '点宽高组合会一起改两个尺寸。要保留原宽度，只改洞口高。向下滚动可设门底。'
      ],
      [
        '3D dimensions',
        'Presets change both dimensions. Edit the height alone to preserve width. Scroll down to set the sill.'
      ]
    ),
    area(
      82,
      93,
      [
        '检查方向',
        '在墙旁查看门扇预览。若方向不合适，向下滚动查看当前门型的反转选项。'
      ],
      [
        'Orientation',
        'Preview the leaf on the wall. Scroll down for the flip options available for this type.'
      ]
    )
  ],
  rsWindow: [
    area(
      0,
      8,
      ['建窗方式', '沿墙插入适合连续放窗。已有异形外框时选三维轮廓建窗。'],
      [
        'Method',
        'Place successive windows on a wall or use a custom outline in 3D.'
      ]
    ),
    area(
      10,
      39,
      ['窗型和净宽', '选择固定、平开或推拉，再按洞口需要的净宽选尺寸。'],
      [
        'Type and width',
        'Choose fixed, casement or sliding, then set the clear width.'
      ]
    ),
    area(
      40,
      58,
      [
        '沿墙定位',
        '鼠标可自由定位。需要统一窗间位置时，按墙端距离或垛宽放置。'
      ],
      [
        'Location',
        'Place freely with the mouse or use a distance from a wall end or a pier width.'
      ]
    ),
    area(
      59,
      83,
      [
        '洞口和窗台',
        '窗台高决定窗底位置。洞口高加窗台高就是窗顶相对墙底的高度。'
      ],
      [
        'Head and sill',
        'The sill sets the bottom. Add the opening height to find the head above the wall base.'
      ]
    ),
    area(
      87,
      94,
      ['连续放置', '单击确认一扇，再移动到下一处。完成后结束插入。'],
      [
        'Repeat',
        'Click once per window. Choose Finish after the last placement.'
      ]
    )
  ],
  rsElevator: [
    area(
      0,
      7,
      ['用途', '用二维放平面符号，三维可同时看轿厢和墙洞。'],
      [
        'Output',
        'Use 2D for symbols or 3D to see the cabin and opening together.'
      ]
    ),
    area(
      8,
      25,
      ['门宽', '先选电梯门洞净宽，下面还有单独的轿厢尺寸。'],
      [
        'Door width',
        'Set the clear door width here. Cabin dimensions are separate.'
      ]
    ),
    area(
      26,
      43,
      ['定位', '用垛宽控制门洞边与墙端的距离，预览时再核对井道位置。'],
      [
        'Placement',
        'Pier sets the distance to the opening edge. Check shaft alignment in the preview.'
      ]
    ),
    area(
      44,
      67,
      ['轿厢', '按宽 × 深选预设，再检查轿厢是否碰到相邻墙。'],
      [
        'Cabin',
        'Choose a width × depth preset and check clearance to nearby walls.'
      ]
    ),
    area(
      68,
      84,
      ['高度和侧向', '门洞高与轿厢高分开填。若轿厢到了过道一侧，反转轿厢侧。'],
      [
        'Height and side',
        'Set door and cabin heights independently. Flip the cabin side if it faces the corridor.'
      ]
    )
  ],
  rsCurtain: [
    area(
      0,
      13,
      ['绘制路径', '选择二维或三维，再沿基线绘制或拾取已有路径。'],
      ['Path', 'Choose 2D or 3D and draw or pick the baseline.']
    ),
    area(
      17,
      38,
      ['外观和高度', '先选样式和室外侧。若玻璃和外框朝向反了，切换室外侧。'],
      [
        'Style and height',
        'Choose a style and base elevation. Flip the exterior if the frame faces inward.'
      ]
    ),
    area(
      38,
      56,
      ['竖向分格', '沿路径排竖梃。按内部线数分格时，填 3 得到 4 列。'],
      [
        'Vertical divisions',
        'Space mullions along the path. Three interior lines give four bays.'
      ]
    ),
    area(
      56,
      74,
      ['横向分格', '沿高度排横挺。先看顶端剩余一格的高度，再调整间距。'],
      [
        'Horizontal divisions',
        'Space transoms up the wall. Check the remaining top panel before adjusting spacing.'
      ]
    ),
    area(
      74,
      88,
      ['截面', '分别控制框、梃和玻璃。需要更多尺寸时向下滚动。'],
      [
        'Sections',
        'Size frames, members and glass separately. Scroll down for further dimensions.'
      ]
    ),
    area(
      91,
      95,
      ['结束路径', '另起一段继续画，或结束并关闭窗口。'],
      ['Finish', 'Start a separate run or finish and close the panel.']
    )
  ],
  rsWallToCurtain: [
    area(
      5,
      18,
      ['幕墙样式', '选外观，再检查朝向室外的是哪一侧。'],
      ['Style', 'Pick a style and check the exterior side.']
    ),
    area(
      19,
      51,
      [
        '立面分格',
        '上半段调竖向分格，下半段调横向分格。按数量分成四列时填三根内部线。'
      ],
      [
        'Divisions',
        'Set verticals above and horizontals below. For four bays, request three interior lines.'
      ]
    ),
    area(
      52,
      86,
      ['杆件尺寸', '分别设竖梃、横挺及边框的截面，检查转角处是否过宽。'],
      [
        'Profiles',
        'Size the mullions, transoms and perimeter frame. Check widths at corners.'
      ]
    ),
    area(
      88,
      96,
      ['转换', '确认后把所选墙转成幕墙。后续可在属性面板继续改。'],
      [
        'Convert',
        'Convert the selected walls. Refine the result later in Properties.'
      ]
    )
  ],
  rsCurtainPlus: [
    area(
      0,
      20,
      ['模式', '简易模式统一调尺寸。精细模式可分开设置各级构件。'],
      [
        'Mode',
        'Use Simple for common dimensions or Detailed to size each member family.'
      ]
    ),
    area(
      20,
      35,
      ['选择几何', '先指定基面，再选用来划分立面的一级竖挺线。'],
      [
        'Inputs',
        'Pick the base surface and the primary mullion lines on the facade.'
      ]
    ),
    area(
      37,
      60,
      ['截面宽厚', '宽度控制正面看到的线宽，厚度控制构件进深。'],
      [
        'Section',
        'Width sets the face seen in elevation. Thickness sets the depth.'
      ]
    ),
    area(
      81,
      90,
      ['确认', '确认构件尺寸后生成，重点看折角和共边处的衔接。'],
      ['Confirm', 'Create the members and inspect folds and shared edges.'],
      66,
      13
    )
  ],
  rsColumn: [
    area(
      5,
      23,
      [
        '定位与截面',
        '根据轴网、方向点或现有墙线选择放置方式，再选圆柱或矩形柱。'
      ],
      [
        'Placement',
        'Choose a placement method and a round or rectangular section.'
      ]
    ),
    area(
      24,
      45,
      ['尺寸和转角', '直接放矩形柱时可输入角度。两点定位时第二点给出方向。'],
      [
        'Size and angle',
        'Enter the angle for direct placement or use a second point to orient the section.'
      ]
    ),
    area(
      45,
      60,
      ['竖向位置', '底标高决定柱脚位置。柱高从柱脚向上计算。'],
      ['Vertical extent', 'Height is measured upward from the base elevation.']
    ),
    area(
      61,
      69,
      ['放置提示', '跟随提示拾取位置或方向点，换一种定位方式时再看一次提示。'],
      [
        'Prompt',
        'Follow the current prompt for position or direction after changing placement method.'
      ]
    ),
    area(
      82,
      92,
      ['结束放置', '完成这一排后结束命令，已放置的柱保留。'],
      ['Finish', 'End placement after the last column in the row.']
    )
  ],
  rsSlab: [
    area(
      1,
      15,
      ['选择范围', '看清选中了几块楼板。只改一块时，先取消其他选择。'],
      [
        'Selection',
        'Check the slab count. Deselect the others to change just one.'
      ]
    ),
    area(
      15,
      37,
      ['厚度', '按上方显示的单位输入。图中填 0.2 代表 200 毫米。'],
      ['Thickness', 'Use the displayed units. Here 0.2 metres is 200 mm.']
    ),
    area(
      38,
      54,
      ['应用或取消', '点应用修改更新选中楼板。还没应用时可以取消本次输入。'],
      [
        'Apply or cancel',
        'Apply updates the selected slabs. Cancel discards pending edits.'
      ]
    )
  ],
  rsWallJoint: [
    area(
      1,
      13,
      [
        '接法',
        '斜接沿角部拼合，平接保留主墙贯通。自动会清除这个节点的手动设置。'
      ],
      [
        'Joint',
        'Miter joins the corner diagonally. Butt keeps a primary wall continuous. Auto clears this override.'
      ]
    ),
    area(
      13,
      37,
      ['平接主墙', '选平接后按视口编号选择贯通墙。列表里的短编号随模型变化。'],
      [
        'Primary wall',
        'In Butt mode match the listed numbers to the viewport. Identifiers vary by model.'
      ]
    ),
    area(
      68,
      90,
      ['应用规则', '核对预览后点应用。不交接时各墙会保留自己的端部。'],
      [
        'Apply',
        'Check the preview and apply. No join keeps the individual wall ends.'
      ]
    )
  ],
  rsDoubleFlightStairs: [
    area(
      0,
      9,
      ['绘制用途', '先画平面可选二维。切到三维后再补梯板和扶手。'],
      [
        'Output',
        'Choose 2D for a plan. Switch to 3D for slab and rail controls.'
      ]
    ),
    area(
      10,
      31,
      ['层高和踏步', '先填上下层高差，给出期望步高和步深，再核对实际级数。'],
      [
        'Rise and tread',
        'Enter the total rise, target riser and going. Check the resulting step count.'
      ]
    ),
    area(
      31,
      53,
      ['平面占地', '梯段宽指单跑宽度。梯井净宽是两跑之间的空隙。'],
      [
        'Footprint',
        'Flight width applies to one run. The well is the gap between the two runs.'
      ]
    ),
    area(
      53,
      74,
      ['三维构造', '设底厚和扶手高。之后还要改尺寸，保留生成参数楼梯对象。'],
      [
        '3D details',
        'Set slab thickness and rail height. Keep the parametric option for later edits.'
      ]
    ),
    area(
      80,
      89,
      ['生成', '确认上下端位置和平台朝向后，点生成落入模型。'],
      [
        'Create',
        'Check both ends and the landing orientation before generating.'
      ],
      18,
      23
    )
  ],
  rsMultiFlightStairs: [
    area(
      0,
      6,
      ['绘制用途', '做平面图选二维。需要看梯板和扶手时切到三维。'],
      ['Output', 'Choose 2D for a plan or 3D to inspect slabs and rails.']
    ),
    area(
      6,
      20,
      ['布局预设', '直跑、L 形、U 形和三跑可以快速起步。路径不规则时选自绘。'],
      [
        'Layout',
        'Start with straight, L, U or three flights. Choose Custom for irregular paths.'
      ],
      2,
      73
    ),
    area(
      21,
      32,
      [
        '路径和基准',
        '可画折线、圆弧、自由曲线或拾取曲线。沿墙边描线时把基准改到对应一侧。'
      ],
      [
        'Path and reference',
        'Draw a polyline, arc or freeform curve, or pick a curve. Trace a wall using the appropriate edge.'
      ]
    ),
    area(
      32,
      46,
      [
        '踏步控制',
        '先填梯段宽和层高。要控制平面进深选固定踏宽，想控制每级升高选目标步高。'
      ],
      [
        'Steps',
        'Enter width and rise. Fix the going to control plan spacing or set a target riser to control step height.'
      ]
    ),
    area(
      46,
      62,
      [
        '转角',
        '手动指定下一段是梯段还是平台，或让两者自动交替。转角可以设水平平台或扇形踏步。'
      ],
      [
        'Turns',
        'Assign runs and landings manually or alternate them. Use a level landing or winders at the turn.'
      ]
    ),
    area(
      62,
      69,
      ['上楼方向', '反向上楼会交换高低端。翻转左右用来改变楼梯所在侧。'],
      [
        'Direction',
        'Reverse ascent to swap the low and high ends. Flip sides to mirror the layout.'
      ]
    ),
    area(
      69,
      81,
      [
        '三维构造',
        '设置梯板厚度。扶手高填 0 可关闭侧扶手，之后可另做独立扶手。'
      ],
      [
        '3D details',
        'Set slab thickness. Enter 0 for rail height to omit built-in side rails and add separate ones later.'
      ]
    ),
    area(
      90,
      95,
      [
        '修正路径',
        '只点错最后一段就撤回上一点。整条路线要换才重画，最后点生成。'
      ],
      [
        'Correct the path',
        'Undo just the last point or redraw the entire path. Generate after checking the preview.'
      ]
    )
  ],
  rsStairBySteps: [
    area(
      0,
      25,
      [
        '三个输入',
        '基础面限定范围，踏步线分割各级，参考线给出先后顺序和扶手方向。'
      ],
      [
        'Three inputs',
        'The surface sets the footprint, the lines divide it and the guide orders the steps and orients the rails.'
      ]
    ),
    area(
      26,
      53,
      ['竖向尺寸', '这里按米输入。先定层高，再检查扶手、踏板厚度和底部高度。'],
      [
        'Heights',
        'Use metres. Set the rise, then check the rail height, tread thickness and base height.'
      ]
    ),
    area(
      53,
      62,
      [
        '方向和成组',
        '发现上下端相反时翻转参考线。需要一起移动构件时勾选成组。'
      ],
      [
        'Direction and grouping',
        'Flip the guide if the ends are reversed. Group the parts to move them together.'
      ]
    ),
    area(
      62,
      84,
      ['部件材质', '踏步与扶手、侧板可用不同材质。先看造型可保留不指定。'],
      [
        'Materials',
        'Assign different materials to treads and rails or side plates, or leave them unassigned.'
      ]
    ),
    area(
      86,
      92,
      ['应用', '核对首末级与洞口边缘，再应用到文档。'],
      [
        'Apply',
        'Check the first and last steps and any openings before applying.'
      ]
    )
  ],
  rsSpiralStair: [
    area(
      0,
      12,
      ['楼梯或坡道', '楼梯可以选标准或空踏板。需要连续坡面时选旋转坡道。'],
      [
        'Stair or ramp',
        'Choose standard or open treads for stairs. Use a spiral ramp for a continuous slope.'
      ]
    ),
    area(
      12,
      31,
      ['圈数与总高', '总高度不变时，增加圈数会拉长路径。检查相邻两圈的净空。'],
      [
        'Turns and rise',
        'More turns over the same rise lengthen the route. Check clearance between turns.'
      ]
    ),
    area(
      31,
      47,
      [
        '内圈和梯宽',
        '底部、顶部填的都是内半径。半径沿高度过渡，梯段宽度保持不变。'
      ],
      [
        'Radii and width',
        'Both radii refer to the inner edge. The radius changes with height while width stays constant.'
      ]
    ),
    area(
      47,
      70,
      [
        '构造和方向',
        '设置底板厚度，反向旋转时勾翻转方向。保留参数对象便于之后调整。'
      ],
      [
        'Construction',
        'Set slab thickness and flip the winding direction if needed. Keep the parametric object for edits.'
      ]
    ),
    area(
      86,
      94,
      ['生成', '看好入口、出口和旋转方向，再点生成。'],
      ['Create', 'Check the entry, exit and winding direction, then generate.'],
      20,
      56
    )
  ],
  rsEscalator: [
    area(
      0,
      19,
      ['设备类型', '切换类型后，检查用层高还是长度控制。'],
      ['Type', 'Check whether the selected type uses rise or length.']
    ),
    area(
      19,
      27,
      ['倾角', '扶梯可选预设角度。水平人行道把角度设为 0°。'],
      [
        'Inclination',
        'Choose a preset for an escalator. Use 0° for a horizontal moving walk.'
      ]
    ),
    area(
      26,
      45,
      ['宽度单位', '常用按钮标毫米，自定义宽度用米。1200 毫米对应 1.2 米。'],
      [
        'Width',
        'Presets use millimetres. Manual width uses metres, so 1200 mm is 1.2 m.'
      ]
    ),
    area(
      46,
      68,
      ['两端空间', '设层高或长度，再核对坑深和平台长度，给两端留出空间。'],
      [
        'End clearances',
        'Set rise or length, then check pit depth and platform length at both ends.'
      ]
    ),
    area(
      82,
      90,
      ['生成', '检查视口预览，再生成。选中结果仍能在属性面板改尺寸。'],
      [
        'Generate',
        'Check the viewport and generate. Edit dimensions later in Properties.'
      ],
      25,
      23
    )
  ],
  rsZigZagRamp: [
    area(
      0,
      18,
      ['选择路径', '选择一条开放折线。水平段可用来做休息平台。'],
      ['Pick path', 'Select an open polyline. Use level segments as landings.']
    ),
    area(
      20,
      43,
      ['宽度和栏杆', '按当前模型单位输入坡道宽度和栏杆高度。'],
      ['Width and rails', 'Enter ramp width and rail height in model units.']
    ),
    area(
      43,
      54,
      ['生成方向', '让坡道从路径向左、居中或向右展开。看转角处是否碰墙。'],
      [
        'Offset side',
        'Build left, centred or right of the path. Check wall clearance at turns.'
      ]
    ),
    area(
      68,
      91,
      ['检查预览', '修改路径或参数后再看折角处的衔接，检查完点生成。'],
      [
        'Preview',
        'Inspect bends after changing the path or settings, then generate.'
      ]
    )
  ],
  rsFadingStair: fadingStair,
  rsFadingStairVertical: fadingStair,
  rsStairRailing: [
    area(
      0,
      16,
      ['布置侧', '生成时两侧内置扶手都会关闭。如果左右都需要扶手，请选双侧。'],
      [
        'Side',
        'Both built-in rails switch off on generation. Choose Both to add a rail on each side.'
      ]
    ),
    area(
      16,
      43,
      ['样式', '从列表选样式。缩略图展示默认构造，实际路径跟随楼梯。'],
      [
        'Style',
        'The thumbnail shows the default construction. The rail follows the actual stair.'
      ]
    ),
    area(
      43,
      66,
      ['高度与柱距', '高度和最大柱距都按米输入。玻璃样式还要看分片宽度。'],
      [
        'Dimensions',
        'Use metres for height and maximum post spacing. Check panel width for glass styles.'
      ]
    ),
    area(
      66,
      76,
      ['高级参数', '展开后按当前样式调整具体构件尺寸。'],
      ['Advanced', 'Expand to adjust individual members of the selected style.']
    ),
    area(
      84,
      92,
      ['生成', '确认后扶手可以单独选中，楼梯变形时会跟随。'],
      [
        'Generate',
        'The rail remains separately selectable and follows stair changes.'
      ],
      44,
      17
    )
  ],
  rsRailing: [
    area(
      0,
      17,
      ['基础线', '拾取栏杆要跟随的曲线，先检查路径端点。'],
      ['Base curve', 'Pick the path and check its end points.']
    ),
    area(
      18,
      54,
      ['样式', '用缩略图比较栏板和立柱的组合，实际效果看视口。'],
      [
        'Style',
        'Compare posts and panels in the thumbnail. Inspect the result in the viewport.'
      ]
    ),
    area(
      54,
      70,
      [
        '高度和分片',
        '这里按米输入。减小最大柱距或分片宽，可让一段栏杆分得更密。'
      ],
      [
        'Height and spacing',
        'Use metres. Reduce maximum spacing or panel width to get more divisions.'
      ]
    ),
    area(
      70,
      85,
      ['后续编辑', '保留参数对象可回到属性里改。展开高级参数调整单个构件。'],
      [
        'Editing',
        'Keep the parametric rail for later changes in Properties. Expand advanced settings for individual parts.'
      ]
    ),
    area(
      83,
      91,
      ['应用', '检查两端和转角后点应用。'],
      ['Apply', 'Inspect ends and corners before applying.']
    )
  ],
  rsRailingConnect: [
    area(
      3,
      27,
      ['连接条件', '样式、尺寸要一致。转角处会生成过渡并连成一件。'],
      [
        'Requirements',
        'Styles and dimensions must match. A transition connects the rails at a turn.'
      ]
    ),
    area(
      28,
      48,
      [
        '最大接头间距',
        '端点之间的空隙必须在这个限值内。先核对单位再增大限值。'
      ],
      [
        'Maximum gap',
        'The end gap must fit the limit. Check model units before increasing it.'
      ]
    ),
    area(
      49,
      79,
      ['连接', '合并后沿用第一件对象的身份，检查转角的过渡。'],
      [
        'Connect',
        'The merged rail retains the first identity. Check the resulting turn.'
      ],
      47,
      44
    )
  ],
  rsSpaceTruss: [
    area(
      0,
      8,
      ['基础网格', '选择决定网架走向和疏密的网格。'],
      ['Base mesh', 'Pick the mesh that defines the pattern and density.']
    ),
    area(
      8,
      18,
      ['结构类型', '双层可用对应节点连接，也可以用面斜杆和 Dual 上弦。'],
      [
        'Structure',
        'For double layers, connect corresponding nodes or use face diagonals and a dual top chord.'
      ]
    ),
    area(
      18,
      34,
      ['间隙与偏移', '先看偏移方向和两层位置，再检查管半径与间隙。'],
      [
        'Gap and offset',
        'Check the offset direction and layer positions before refining pipe radius and gap.'
      ]
    ),
    area(
      35,
      57,
      [
        '节点 A 和 B',
        '上下层可以用不同节点。更换节点类型后，下方会出现相应的尺寸。'
      ],
      [
        'Nodes A and B',
        'Choose each layer independently. The dimensions below change with the node type.'
      ]
    ),
    area(
      60,
      71,
      [
        '分别合并',
        '要分开选杆件和节点两组，可保留勾选。需要逐件处理时取消勾选。'
      ],
      [
        'Join separately',
        'Keep this on for separate member and node sets. Clear it to work on individual parts.'
      ]
    ),
    area(
      86,
      93,
      ['应用', '检查底部状态里的杆件和节点数量，再确定输出。'],
      [
        'Apply',
        'Check the member and node counts in the status area before applying.'
      ]
    )
  ],
  rsTimberJoint: [
    area(
      0,
      7,
      ['分类和节点', '先选柱脚或梁连接等分类，再选具体做法。'],
      [
        'Family and type',
        'Pick a family such as post bases or beam connections, then choose the detail.'
      ]
    ),
    area(
      7,
      31,
      ['构造示意', '按图例区分木材、钢件和紧固件。示意图不随输入尺寸缩放。'],
      [
        'Diagram',
        'Use the legend to identify timber, steel and fasteners. The illustration is static.'
      ]
    ),
    area(
      32,
      43,
      ['选取构件', '按按钮提示选柱或梁。切换类型后检查已经识别的构件数量。'],
      [
        'Members',
        'Select posts or beams as prompted. Check the count again after switching types.'
      ]
    ),
    area(
      44,
      54,
      [
        '支承与截面',
        '图中以柱底为基准。要手动指定板件尺寸时检查自动取值选项。'
      ],
      [
        'Support',
        'Here the post base sets the reference. Check automatic sizing before editing plate dimensions.'
      ]
    ),
    area(
      54,
      79,
      [
        '尺寸',
        '尺寸用毫米。按节点类型查看板厚、孔距等项目，更多字段向下滚动查看。'
      ],
      [
        'Dimensions',
        'Enter millimetres. Scroll to find the plate or fastener dimensions for this connection.'
      ]
    ),
    area(
      80,
      92,
      ['显示与生成', '按需要显示参数标注、隐藏原始物体，检查预览后生成。'],
      [
        'Display and create',
        'Choose whether to show labels and hide originals, then check the preview and generate.'
      ]
    )
  ],
  rsElevationPanel: [
    area(
      3,
      41,
      ['楼层列表', '双击名称或数值编辑。双击最左侧标记列可切换楼层。'],
      [
        'Levels',
        'Double-click a name or value to edit it. Double-click the marker column to switch floors.'
      ]
    ),
    area(
      41,
      46,
      ['建立楼层', '已有标高可拾取，也可以添加楼层后手动填名称和标高。'],
      ['Add levels', 'Pick existing levels or add and name them manually.']
    ),
    area(
      46,
      60,
      [
        '三维裁剪',
        '用上方和下方范围控制当前层显示，更新剖切后检查。显示全部可恢复全楼。'
      ],
      [
        'Model slice',
        'Set the range above and below, update the slice and use Show All to see the whole building.'
      ]
    ),
    area(
      60,
      75,
      ['楼层平面', '切高决定平面切过哪些门窗，下面两项限定这一层的上下范围。'],
      [
        'Plan cut',
        'Cut height determines which openings are cut. The next two settings bound the floor range.'
      ]
    ),
    area(
      75,
      81,
      ['填充与样式', '选无填充、实填或图案，再进平面样式调整图面表达。'],
      [
        'Fill and style',
        'Choose no fill, solid or pattern, then use plan styles to refine the drawing.'
      ]
    ),
    area(
      81,
      90,
      [
        '两种看图方式',
        '需要单独一张图就生成新二维图。想在原位看构件就打开平面，完成后返回模型。'
      ],
      [
        'Drawing or live plan',
        'Create a separate drawing or open a live plan to inspect model objects. Return to the model when done.'
      ]
    )
  ],
  rsElevation2D: [
    area(
      2,
      22,
      ['楼层区域', '地上和地下分开添加。室外地坪可设为负值。'],
      [
        'Zone',
        'Add above-ground and basement groups separately. The outdoor ground level can be negative.'
      ],
      2,
      70
    ),
    area(
      22,
      53,
      ['分组顺序', '列表按实际立面从上往下排列。地下越深，组的位置越靠下。'],
      [
        'Group order',
        'The list follows the elevation from top to bottom, with deeper basements lower down.'
      ],
      2,
      70
    ),
    area(
      53,
      84,
      [
        '层高、层数和功能',
        '相同层高一次填层数，再点添加。改已有组时选中后点更新。功能可供面积估算读取。'
      ],
      [
        'Height, count and use',
        'Enter repeated floors once and add the group. Select and update to edit. Area estimates can use the optional function.'
      ],
      2,
      70
    ),
    area(
      4,
      88,
      ['立面示意', '核对楼层编号、各层标高和室外地坪位置。'],
      ['Preview', 'Check storey numbers, elevations and outdoor ground level.'],
      73,
      24
    ),
    area(
      85,
      95,
      ['汇总', '核对地上、地下层数和总高。点右侧生成，再到视口指定插入点。'],
      [
        'Summary',
        'Check floor counts and height. Click Generate on the right and pick the insertion point.'
      ],
      2,
      70
    )
  ],
  rsSmartPipe: [
    area(
      6,
      12,
      [
        '四个页签',
        '建模页组织中心线和规格，编辑页修改已有管网，附件页加构件，统计页检查碰撞和出图。'
      ],
      [
        'Four tabs',
        'Build from routes and sizes, edit a network, add accessories or use the last tab for clash checks and drawings.'
      ]
    ),
    area(
      12,
      23,
      [
        '规格与拾取',
        '设好规格再拾取同尺寸的中心线。修改已选组时，点应用到选中组。'
      ],
      [
        'Specifications',
        'Pick centre lines that share a size. Apply any later changes to the selected group.'
      ]
    ),
    area(
      23,
      47,
      [
        '规格组',
        '列表里按组管理中心线。需要独立管网时，先检查是否勾了自动接入。'
      ],
      [
        'Groups',
        'Manage routes by group. Check automatic connection before starting an independent network.'
      ]
    ),
    area(
      47,
      54,
      ['自动避障', '避障的净距来自统计页。先设净距，再尝试布线。'],
      [
        'Routing',
        'Set the clash clearance on the statistics tab before routing around obstacles.'
      ]
    ),
    area(
      54,
      68,
      ['连接方式', '图中是承插连接。切换方式后按可见字段检查接口尺寸。'],
      [
        'Joints',
        'The example shows a socket connection. Check the available dimensions after switching joint types.'
      ]
    ),
    area(
      80,
      92,
      ['预览与写入', '更新预览后检查转角和支路，再生成或更新管网。'],
      [
        'Preview and commit',
        'Refresh the preview and check bends and branches before creating or updating the network.'
      ]
    )
  ]
}
