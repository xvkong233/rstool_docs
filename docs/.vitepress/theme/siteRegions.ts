import type { Region } from './studioRegions'

export const commandTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsCityGenerator: [
    { key: 'rsCityGenerator', zh: '场地', en: 'Site' },
    { key: 'rsCityGeneratorRoads', zh: '道路', en: 'Roads' },
    { key: 'rsCityGeneratorOutput', zh: '输出', en: 'Output' },
    { key: 'rsCityGeneratorPlans', zh: '方案', en: 'Schemes' }
  ],
  rsAutoParking: [
    { key: 'rsAutoParking', zh: '布置', en: 'Layout' },
    { key: 'rsAutoParkingIssues', zh: '通行', en: 'Issues' },
    { key: 'rsAutoParkingCompare', zh: '比选', en: 'Compare' },
    { key: 'rsAutoParkingZones', zh: '分区', en: 'Zones' },
    { key: 'rsAutoParkingVehicle', zh: '扫掠', en: 'Vehicle' }
  ],
  rsRoadLine: [
    { key: 'rsRoadLine', zh: '道路与标线', en: 'Road and markings' },
    { key: 'rsRoadLineDimensions', zh: '尺寸参数', en: 'Dimensions' }
  ],
  rsTerrainAnalysis: [
    { key: 'rsTerrainAnalysis', zh: '高程分析', en: 'Elevation' },
    {
      key: 'rsTerrainAnalysisCustom',
      zh: '建筑朝向与自定义色带',
      en: 'Orientation and custom colours'
    }
  ],
  rsTerrainRoad: [
    { key: 'rsTerrainRoad', zh: '随地形', en: 'Follow terrain' },
    { key: 'rsTerrainRoadGrade', zh: '限坡修整', en: 'Grade fitting' },
    { key: 'rsTerrainRoadCurves', zh: '弯道与附属', en: 'Curves and furniture' }
  ]
}

export const siteRegions: Record<string, Region[]> = {
  rsCityGenerator: [
    {
      box: [2, 1, 94, 5],
      pin: [80.02, 3.5],
      zh: [
        '功能页签',
        '从场地开始。道路和建筑管布局，外观和资产管样式，生成前到输出页选配景。'
      ],
      en: [
        'Workspace',
        'Start with Site. Roads and Buildings define the layout. Appearance and Assets set the look. Output controls street details.'
      ]
    },
    {
      box: [2, 7, 92, 17],
      pin: [78.36, 15.5],
      zh: [
        '用地边界',
        '选一条闭合曲线。没有图纸时，点下方的 600 × 450 米示例场地就能试用。'
      ],
      en: [
        'Boundary',
        'Pick a closed curve or try the 600 × 450 m sample site without drawing one.'
      ]
    },
    {
      box: [2, 26, 92, 28],
      pin: [78.36, 40],
      zh: [
        '城市预设',
        '先看缩略图，再选接近项目的街区类型。切换预设会一起改动道路和建筑设置。'
      ],
      en: [
        'Preset',
        'Choose a district pattern from the thumbnail. Changing presets resets several road and building settings together.'
      ]
    },
    {
      box: [2, 55, 92, 13],
      pin: [78.36, 61.5],
      zh: [
        '禁建区和地形',
        '把保留用地设为禁建区。需要起伏时选择单层地形网格。'
      ],
      en: [
        'Exclusions and terrain',
        'Exclude land you want to keep clear. Pick a terrain mesh with one elevation at each XY location.'
      ]
    },
    {
      box: [2, 69, 92, 12],
      pin: [78.36, 75],
      zh: [
        '水体与岸线',
        '沿河项目可在这里加入水域。向下滚动还能设置功能分区。'
      ],
      en: [
        'Water',
        'Add a water boundary for a waterfront site. Scroll down to define land uses.'
      ]
    },
    {
      box: [2, 82, 69, 5],
      pin: [59.27, 84.5],
      zh: [
        '生成预览',
        '先看道路是否贯通、建筑是否越界。换种子可以试另一种布局。'
      ],
      en: [
        'Preview',
        'Check connectivity and building limits. Try another seed for a different layout.'
      ]
    },
    {
      box: [2, 88, 92, 8],
      pin: [78.36, 92],
      zh: [
        '写入新方案',
        '需要保留两版时选写入新方案。要改旧方案，先到输出页指定更新目标。'
      ],
      en: [
        'Write a new scheme',
        'Keep both versions by writing a new scheme. To revise an existing one, select an update target on Output.'
      ]
    }
  ],
  rsCityGeneratorRoads: [
    {
      box: [2, 7, 92, 13],
      pin: [78.36, 13.5],
      zh: [
        '添加或修改道路',
        '先选择添加道路或点选已有道路。道路宽度可直接输入，也能用常用路宽。'
      ],
      en: [
        'Add or edit',
        'Add a road or pick an existing one. Enter a width or choose a preset.'
      ]
    },
    {
      box: [2, 21, 92, 12],
      pin: [78.36, 27],
      zh: [
        '应用道路草稿',
        '橙线是未应用的草稿。检查后应用并更新，或还原这次修改。'
      ],
      en: [
        'Apply draft',
        'Orange lines show pending edits. Apply and update or discard the draft.'
      ]
    },
    {
      box: [2, 34, 92, 12],
      pin: [78.36, 40],
      zh: [
        '路网体检',
        '生成后检查断头、断接和零碎空地。选中一条提示，再定位到对应位置。'
      ],
      en: [
        'Network check',
        'Look for dead ends, breaks and leftover spaces. Select a finding to locate it.'
      ]
    },
    {
      box: [2, 48, 92, 16],
      pin: [78.36, 56],
      zh: [
        '重新规划',
        '局部改路时尽量保留周边布局。确定要整片重排时再用重新规划全部建筑布局。'
      ],
      en: [
        'Replan',
        'Road edits can preserve surrounding blocks. Replan all buildings only when you intend to redo the full layout.'
      ]
    },
    {
      box: [2, 64, 92, 17],
      pin: [78.36, 72.5],
      zh: [
        '默认路宽和人行道',
        '这里定通用尺寸。只改某一条路的宽度用上方的道路编辑。向下可换路网模式。'
      ],
      en: [
        'Default widths',
        'Set the typical road and sidewalk widths. Use the top editor for a single road. Scroll down for network patterns.'
      ]
    }
  ],
  rsCityGeneratorOutput: [
    {
      box: [2, 7, 92, 16],
      pin: [78.36, 15],
      zh: ['街道配景', '用行道树、路灯和车辆补充街景。树木间距以米为单位。'],
      en: [
        'Street details',
        'Add trees, lights and vehicles. Tree spacing is in metres.'
      ]
    },
    {
      box: [2, 23, 92, 9],
      pin: [78.36, 27.5],
      zh: ['住宅配套', '先试一键补全，再按需要降低场地配景密度。'],
      en: [
        'Residential details',
        'Start with automatic residential details, then adjust their density.'
      ]
    },
    {
      box: [2, 32, 92, 24],
      pin: [78.36, 44],
      zh: [
        '场地设施',
        '部分设施依赖人行道和步行网络。勾了却没有出现时，先检查是否有可达的空间。'
      ],
      en: [
        'Amenities',
        'Some facilities require paths or sidewalks. Check pedestrian access and available space if an item is missing.'
      ]
    },
    {
      box: [2, 57, 92, 17],
      pin: [78.36, 65.5],
      zh: [
        '庭院与沿街空间',
        '根据街区类型选择庭院、广场和绿化，检查车行入口有没有被遮挡。'
      ],
      en: [
        'Courts and frontage',
        'Choose courtyards, plazas and planting to fit the block and check vehicle access.'
      ]
    },
    {
      box: [2, 74, 92, 7],
      pin: [78.36, 77.5],
      zh: [
        '对象数量',
        '大范围模型可以按街区与材质合并，减少对象数量。向下滚动可找方案更新选项。'
      ],
      en: [
        'Object count',
        'Merge by block and material for fewer objects. Scroll down for update options.'
      ]
    }
  ],
  rsCityGeneratorPlans: [
    {
      box: [2, 7, 92, 7],
      pin: [78.36, 10.5],
      zh: [
        '数量与步长',
        '比较数量控制一次试几版，随机步长控制相邻方案的种子差。'
      ],
      en: [
        'Count and step',
        'Set how many variants to try and how far to advance the seed each time.'
      ]
    },
    {
      box: [2, 14, 92, 8],
      pin: [78.36, 18],
      zh: [
        '批量生成比较方案',
        '用相同场地试不同布局。比较时采用体量模型以便快速查看。'
      ],
      en: [
        'Generate variants',
        'Try layouts on the same site. Comparison uses massing models for speed.'
      ]
    },
    {
      box: [2, 22, 92, 18],
      pin: [78.36, 31],
      zh: [
        '指标表',
        '对比建筑数量、覆盖率、容积率和车位。选中一行，再到视口看空间关系。'
      ],
      en: [
        'Comparison',
        'Compare buildings, coverage, floor area ratio and parking. Inspect the selected row in the viewport.'
      ]
    },
    {
      box: [2, 40, 92, 10],
      pin: [78.36, 45],
      zh: [
        '预览与应用',
        '只想对照就预览并返回当前方案。希望接着修改这一版时点应用选中方案。'
      ],
      en: [
        'Preview or apply',
        'Preview and return to compare. Apply the selected scheme to continue editing it.'
      ]
    },
    {
      box: [2, 50, 92, 15],
      pin: [78.36, 57.5],
      zh: [
        '保留方案',
        '比较结果只留在当前会话。需要下次继续时，先导出想保留的方案。'
      ],
      en: [
        'Keep a variant',
        'Comparisons last for this session. Export a variant to reopen it later.'
      ]
    }
  ],
  rsRoadGenerator: [
    {
      box: [2, 11, 23, 41],
      pin: [21.09, 31.5],
      zh: [
        '道路等级',
        '按路幅把中心线分成最多三组。只有一种宽度时用一行即可。'
      ],
      en: [
        'Road levels',
        'Group centre lines by width. Use just one row if all widths match.'
      ]
    },
    {
      box: [25, 11, 42, 41],
      pin: [59.86, 31.5],
      zh: [
        '拾取中心线',
        '逐级选取同一水平面上的开放曲线。每条中心线只分给一个等级。'
      ],
      en: [
        'Pick centre lines',
        'Select open curves on one horizontal plane. Assign each curve to one level only.'
      ]
    },
    {
      box: [68, 11, 26, 41],
      pin: [89.58, 31.5],
      zh: [
        '路幅',
        '这里填整条路的宽度。先看表头的模型单位，图中 30 表示 30 米。'
      ],
      en: [
        'Width',
        'Set the full road width in the units shown above the fields. Here 30 means 30 metres.'
      ]
    },
    {
      box: [2, 54, 92, 23],
      pin: [78.36, 65.5],
      zh: [
        '预览颜色',
        '橙色是独立路段，绿色是独立岔口。缺少一小段时先比较分段长度和路宽。'
      ],
      en: [
        'Preview colours',
        'Orange shows road segments and green shows junctions. Check short segments against road width.'
      ]
    },
    {
      box: [50, 75.7, 25, 10.8],
      pin: [68, 81.1],
      zh: [
        '创建道路',
        '检查交叉口后创建道路。每段输出的一对边线可以继续做道路标线。'
      ],
      en: [
        'Create',
        'Check intersections. The two side curves from each segment are ready for road markings.'
      ]
    }
  ],
  rsAutoParking: [
    {
      box: [2, 4, 92, 9],
      pin: [78.36, 8.5],
      zh: [
        '边界和排除区',
        '选外圈闭合线。再把要留空的建筑或花坛轮廓选作排除区。'
      ],
      en: [
        'Boundary and exclusions',
        'Select the closed perimeter, then exclude building or planting footprints.'
      ]
    },
    {
      box: [2, 13, 92, 9],
      pin: [78.36, 17.5],
      zh: [
        '出入口和排向',
        '在边界上拾取出入口。用两点确定车位排向，默认沿世界 X 轴。'
      ],
      en: [
        'Access and axis',
        'Pick entrances on the boundary. Set the row direction with two points or keep world X.'
      ]
    },
    {
      box: [2, 23, 92, 11],
      pin: [78.36, 28.5],
      zh: [
        '内排布置',
        '垂直式用 90°。斜列和鱼骨可选 45° 或 60°，再设双向或单向车流。'
      ],
      en: [
        'Layout',
        'Use 90° for perpendicular bays. Angled and herringbone layouts offer 45° or 60° and one- or two-way flow.'
      ]
    },
    {
      box: [2, 34, 92, 24],
      pin: [78.36, 46],
      zh: [
        '车位与车道',
        '分别填车位宽、长和车道宽。开口半径管入口形状，行车转弯半径用于检查转弯空间。'
      ],
      en: [
        'Dimensions',
        'Size the bays and aisles. Opening radius shapes the entrance. Turning radius affects manoeuvring space.'
      ]
    },
    {
      box: [2, 58, 92, 14],
      pin: [78.36, 65],
      zh: [
        '输出选项',
        '按需要开绿化带和转角让宽。要把预览里的道路和行车信息带到模型，勾选最后一项。'
      ],
      en: [
        'Output options',
        'Choose green belts and extra corner space. Enable the final option to include roads and driving information.'
      ]
    },
    {
      box: [2, 77, 92, 17],
      pin: [78.36, 85.5],
      zh: [
        '车位数和提示',
        '布局更新后看数量和状态。视口出现红色提示时，切到通行页定位问题。'
      ],
      en: [
        'Count and status',
        'Check the updated count and status. Investigate red warnings on the Issues tab.'
      ]
    }
  ],
  rsAutoParkingIssues: [
    {
      box: [2, 6, 92, 19],
      pin: [78.36, 15.5],
      zh: [
        '问题列表',
        '先在布置页选好边界并生成预览，再从列表找转弯或接入问题。'
      ],
      en: [
        'Issue list',
        'Preview a layout first. Review turning or access issues here.'
      ]
    },
    {
      box: [2, 26, 61, 11],
      pin: [52.63, 31.5],
      zh: [
        '试修与采用',
        '选一处问题，点试修。检查车位和道路的变化，再决定采用或恢复预览。'
      ],
      en: [
        'Try repair',
        'Test one repair. Inspect the effect on bays and aisles before accepting or discarding it.'
      ]
    },
    {
      box: [2, 37, 35, 9],
      pin: [31.05, 41.5],
      zh: ['清除局部调整', '要从原布局重新试修，可清除已做的局部调整。'],
      en: [
        'Clear local edits',
        'Return to the original layout before testing another set of changes.'
      ]
    }
  ],
  rsAutoParkingCompare: [
    {
      box: [2, 5, 36, 8],
      pin: [31.88, 9],
      zh: ['开始比选', '保持车位尺寸和出入口不变，尝试不同排向和类型。'],
      en: [
        'Compare layouts',
        'Try alternative directions and patterns using the current dimensions and entrances.'
      ]
    },
    {
      box: [2, 13, 92, 27],
      pin: [78.36, 26.5],
      zh: ['比较列表', '总数之外还要对照可达车位、通行问题和绿化。'],
      en: [
        'Compare results',
        'Check accessible bays, traffic issues and planting alongside total capacity.'
      ]
    },
    {
      box: [2, 40, 52, 12],
      pin: [45.16, 46],
      zh: [
        '采用方案',
        '看好预览后采用该方案，或恢复当前布置。采用后仍要点生成才会写入模型。'
      ],
      en: [
        'Use layout',
        'Adopt a preview or restore the current layout. Generate to write the chosen result.'
      ]
    }
  ],
  rsAutoParkingZones: [
    {
      box: [2, 6, 92, 21],
      pin: [78.36, 16.5],
      zh: [
        '添加分区',
        '选择场地内的闭合曲线，给局部单独指定排法。列表中也能切回基础内排。'
      ],
      en: [
        'Add zone',
        'Pick a closed curve inside the site for a local arrangement. Select the base layout to return to it.'
      ]
    },
    {
      box: [2, 28, 92, 11],
      pin: [78.36, 33.5],
      zh: [
        '分区布置',
        '例如主区垂直停车，狭长的支区改用斜列式，再拾取本区排向。'
      ],
      en: [
        'Local layout',
        'Keep perpendicular bays in the main area and set an angled pattern and axis for a narrow side zone.'
      ]
    },
    {
      box: [2, 39, 92, 25],
      pin: [78.36, 51.5],
      zh: ['锁定一排', '在列表中选中要保留的一排，再点锁定此排。'],
      en: [
        'Lock a row',
        'Select the row to preserve in the list, then lock it.'
      ]
    }
  ],
  rsAutoParkingVehicle: [
    {
      box: [2, 6, 92, 14],
      pin: [78.36, 13],
      zh: [
        '车型和车长',
        '可以先选标准小客车。要检查特殊车型时用自定义，车身尺寸按米填。'
      ],
      en: [
        'Vehicle and length',
        'Try the passenger car or define a custom vehicle. Enter dimensions in metres.'
      ]
    },
    {
      box: [2, 20, 92, 19],
      pin: [78.36, 29.5],
      zh: [
        '转弯参数',
        '检查车宽、轴距、后悬和最大前轮转角。车身扫过的范围可能比参考轨迹宽。'
      ],
      en: [
        'Turning geometry',
        'Check width, wheelbase, rear overhang and steering angle. The body sweeps a wider area than the reference line.'
      ]
    },
    {
      box: [2, 39, 92, 9],
      pin: [78.36, 43.5],
      zh: [
        '检查对象',
        '在出入口、弯道和车位入位之间选择。检查入口前先在布置页拾取出入口。'
      ],
      en: [
        'Check type',
        'Select an entrance, turn or parking manoeuvre. Pick entrances on Layout first for an entrance check.'
      ]
    },
    {
      box: [2, 48, 52, 11],
      pin: [45.16, 53.5],
      zh: [
        '选位置或复查',
        '到视口点要检查的位置，看哪侧可能碰撞。调整后可复查相同位置。'
      ],
      en: [
        'Pick or repeat',
        'Pick a location and check the contact side. Recheck the same place after edits.'
      ]
    }
  ],
  rsRoadLine: [
    {
      box: [2, 5, 92, 10],
      pin: [78.36, 10],
      zh: [
        '道路模式和驾驶位置',
        '选纯标线或带花池的模式。实虚线方向不对时检查驾驶位置。'
      ],
      en: [
        'Mode and driver position',
        'Choose markings or a planter. Check driver position if the mixed solid and dashed lines are reversed.'
      ]
    },
    {
      box: [2, 15, 92, 9],
      pin: [78.36, 19.5],
      zh: ['输出与车道宽', '选择 Mesh 或 NURBS。3.5 米是单条车道的宽度。'],
      en: [
        'Output and lanes',
        'Choose Mesh or NURBS. The 3.5 m value is the width of one lane.'
      ]
    },
    {
      box: [2, 24, 92, 17],
      pin: [78.36, 32.5],
      zh: [
        '线型',
        '分别选中心、车道、边缘和减速标线。花池模式会取代对应位置的标线。'
      ],
      en: [
        'Marking types',
        'Set centre, lane, edge and slowdown markings. Planters replace markings at their locations.'
      ]
    },
    {
      box: [2, 43, 92, 19],
      pin: [78.36, 52.5],
      zh: [
        '成对添加',
        '先点第一段道路的两侧边线，再点第二段的两侧。按 Enter 后检查列表。'
      ],
      en: [
        'Add pairs',
        'Pick both edges of the first road before both edges of the next. Press Enter and check the list.'
      ]
    },
    {
      box: [2, 63, 58, 9],
      pin: [50.14, 67.5],
      zh: ['移除选中', '配错一对时只移除该组，再按正确顺序添加。'],
      en: [
        'Remove selected',
        'Remove just the mismatched pair and pick it again in order.'
      ]
    },
    {
      box: [2, 72, 64, 11],
      pin: [55.12, 77.5],
      zh: [
        '更新和生成',
        '改参数会自动预览。核对箭头、虚线和两端位置后点生成。'
      ],
      en: [
        'Refresh and generate',
        'Changes update the preview. Check arrows, dashes and road ends, then generate.'
      ]
    }
  ],
  rsRoadLineDimensions: [
    {
      box: [2, 5, 92, 9],
      pin: [78.36, 9.5],
      zh: ['线宽和净距', '线宽控制单条标线，净距控制双线之间留白的宽度。'],
      en: [
        'Width and gap',
        'Stripe width sizes one line. Double gap sets the space between two lines.'
      ]
    },
    {
      box: [2, 14, 92, 9],
      pin: [78.36, 18.5],
      zh: [
        '虚线节奏',
        '虚线长度和间隔共同决定重复距离。图中每 2 米实线后留 4 米。'
      ],
      en: [
        'Dash pattern',
        'Length and gap define a repeat. Here 2 m of paint is followed by a 4 m gap.'
      ]
    },
    {
      box: [2, 23, 92, 9],
      pin: [78.36, 27.5],
      zh: [
        '减速标线',
        '先在道路与标线页打开减速标线，再调减速段长度和间隔。道路过短会跳过。'
      ],
      en: [
        'Slowdown zone',
        'Enable slowdown markings on the first tab to edit zone length and spacing. Short roads may be skipped.'
      ]
    },
    {
      box: [2, 43, 92, 20],
      pin: [78.36, 53],
      zh: ['核对路段', '切换页签后列表仍保留。用同一组边线比较不同尺寸。'],
      en: [
        'Review routes',
        'The road list remains available so you can compare dimensions on the same edges.'
      ]
    }
  ],
  rsTerrainAnalysis: [
    {
      box: [2, 8, 92, 10],
      pin: [78.36, 13],
      zh: [
        '分析种类',
        '先选想回答的问题。高程看哪里高低，坡度看哪里陡，积水风险看哪些低处容易汇水。'
      ],
      en: [
        'Analysis type',
        'Use elevation for heights, slope for steepness or ponding risk to identify places where water may collect.'
      ]
    },
    {
      box: [2, 18, 92, 9],
      pin: [78.36, 22.5],
      zh: [
        '渐变颜色',
        '先选预设。需要配合图纸时用自定义渐变，分别选择低、中、高值颜色。'
      ],
      en: [
        'Colour scheme',
        'Start from a preset or choose a custom gradient for the low, middle and high values.'
      ]
    },
    {
      box: [2, 27, 92, 9],
      pin: [78.36, 31.5],
      zh: [
        '图例标注数量',
        '从 2 到 20 个标注中选一个。它改变图例上的数字密度，不会细分地形。'
      ],
      en: [
        'Legend labels',
        'Choose 2 to 20 labels. This changes the scale labels without refining the mesh.'
      ]
    },
    {
      box: [2, 37, 92, 11],
      pin: [78.36, 42.5],
      zh: [
        '色带预览',
        '先看颜色怎么过渡。切换指标后要重新读图例，避免把颜色直接当作高低或好坏。'
      ],
      en: [
        'Colour preview',
        'Inspect the ramp. Read the legend again when changing analysis type because the colours have different meanings.'
      ]
    },
    {
      box: [2, 50, 92, 22],
      pin: [78.36, 61],
      zh: [
        '状态和提示',
        '转动视口核对着色范围。切换分析时，下方会显示该指标的含义。'
      ],
      en: [
        'Hints and status',
        'Orbit to check coverage. Changing the analysis updates its explanation here.'
      ]
    },
    {
      box: [47, 81, 32, 10],
      pin: [73.56, 86],
      zh: ['生成', '预览完成后点生成，将分析网格和图例放进文档。'],
      en: [
        'Generate',
        'Wait for the preview, then create the coloured mesh and legend in the document.'
      ]
    }
  ],
  rsTerrainAnalysisCustom: [
    {
      box: [2, 6, 92, 14],
      pin: [78.36, 13],
      zh: [
        '选择组合',
        '分析种类选建筑朝向适宜性，渐变颜色选自定义渐变，就能看到图中的两组附加设置。'
      ],
      en: [
        'Combination',
        'Choose Building Orientation and Custom Gradient to reveal both extra settings.'
      ]
    },
    {
      box: [2, 20, 92, 7],
      pin: [78.36, 23.5],
      zh: ['图例密度', '这里把标注数改成 5，方便读出中间分值。'],
      en: [
        'Labels',
        'This example uses five labels to show intermediate scores.'
      ]
    },
    {
      box: [2, 27, 92, 15],
      pin: [78.36, 34.5],
      zh: [
        '自定义颜色',
        '从上到下设置低值、中值和高值。希望高分显示绿色，就把高值改成绿色。'
      ],
      en: [
        'Custom colours',
        'Set low, middle and high stops in order. To show high scores in green, set the high stop to green.'
      ]
    },
    {
      box: [2, 42, 92, 13],
      pin: [78.36, 48.5],
      zh: [
        '所在半球',
        '北半球按南向优先，南半球按北向优先。按项目所在地选择。'
      ],
      en: [
        'Hemisphere',
        'Choose the project hemisphere. Northern favours south-facing slopes and Southern favours north-facing slopes.'
      ]
    },
    {
      box: [2, 57, 92, 16],
      pin: [78.36, 65],
      zh: [
        '分数怎么看',
        '朝向占 50%，坡度占 35%，粗糙度占 15%。近平地的朝向限制较小。'
      ],
      en: [
        'Score',
        'Orientation contributes 50%, slope 35% and roughness 15%. Nearly level ground allows greater flexibility.'
      ]
    }
  ],
  rsTerrainBalance: [
    {
      box: [2, 1, 92, 16],
      pin: [78.36, 9],
      zh: [
        '挖填和净土方',
        '示例挖方 128、填方 116 立方米，相减为正 12，说明共同范围内有余方。'
      ],
      en: [
        'Volumes',
        'The example shows 128 m³ cut and 116 m³ fill. The difference is a 12 m³ surplus within the common area.'
      ]
    },
    {
      box: [2, 18, 92, 21],
      pin: [78.36, 28.5],
      zh: [
        '覆盖情况',
        '示例中 950 平方米可比，还有 50 平方米没有两组高程。缺失部分不计入挖填量。'
      ],
      en: [
        'Coverage',
        'Both meshes supply elevations for 950 m². The missing 50 m² are excluded from volume calculations.'
      ]
    },
    {
      box: [2, 39, 92, 15],
      pin: [78.36, 46.5],
      zh: [
        '允许净差',
        '比较净土方的绝对值和允许值。示例中 12 大于 1，超出设定范围。修改这里不会移动地形。'
      ],
      en: [
        'Tolerance',
        'Compare the absolute net volume with the threshold. Here 12 exceeds 1. Changing tolerance leaves the terrain in place.'
      ]
    },
    {
      box: [2, 54, 92, 14],
      pin: [78.36, 61],
      zh: [
        '显示挖填预览',
        '橙色是挖方，绿色是填方。如果颜色与设计相反，先检查原始和设计地形的选择顺序。'
      ],
      en: [
        'Preview',
        'Orange indicates cut and green fill. If reversed, check which terrain you selected first.'
      ]
    },
    {
      box: [2, 76, 57, 7],
      pin: [40, 79],
      zh: [
        '写入内容',
        '汇总文字看总量，点阵看分布。需要局部数值时再勾选点位高差。'
      ],
      en: [
        'Outputs',
        'Use summary text for totals, point clouds for distribution and height labels for local differences.'
      ]
    },
    {
      box: [54, 82.9, 22, 7.6],
      pin: [62, 86.7],
      zh: ['生成', '确认统计范围和勾选项后写入。修改地形后重新比较。'],
      en: [
        'Generate',
        'Check coverage and outputs before writing them. Repeat the comparison after terrain edits.'
      ]
    }
  ],
  rsTerrainRoad: [
    {
      box: [2, 1, 92, 8],
      pin: [78.36, 5],
      zh: [
        '两组输入',
        '先选一个地形网格，再选一条或多条开放路线。检查整幅道路能否落在网格范围里。'
      ],
      en: [
        'Inputs',
        'Pick one terrain mesh and one or more open routes. Check that the full road width fits the terrain.'
      ]
    },
    {
      box: [2, 12, 92, 9],
      pin: [78.36, 16.5],
      zh: [
        '高程模式',
        '随地形会跟随中心线下方的地面高程，横断面保持水平。需要控制纵坡时切换到限坡修整。'
      ],
      en: [
        'Elevation mode',
        'Follow uses the terrain beneath the centreline with level cross sections. Switch to grade fitting to limit slopes.'
      ]
    },
    {
      box: [2, 21, 92, 14],
      pin: [78.36, 28],
      zh: [
        '道路与路口',
        '设置路面总宽和单侧路肩。采样间距影响沿线取样密度，圆角半径用于路口。'
      ],
      en: [
        'Cross section',
        'Set total pavement width and shoulder width per side. Sampling controls point density. The radius rounds junctions.'
      ]
    },
    {
      box: [2, 42, 92, 13],
      pin: [78.36, 48.5],
      zh: [
        '各路线宽度',
        '选完路线后可逐条改宽。修改默认值只同步尚未单独设置的路线。'
      ],
      en: [
        'Individual widths',
        'Override widths after picking routes. The default only updates routes without an override.'
      ]
    },
    {
      box: [2, 55, 92, 14],
      pin: [78.36, 62],
      zh: [
        '纵坡提示',
        '随地形模式下，超过这里的数值会提示。它不会自动把陡坡修到该数值。'
      ],
      en: [
        'Grade warning',
        'Follow mode warns when a grade exceeds this value. It leaves the steep profile in place.'
      ]
    },
    {
      box: [2, 69, 92, 14],
      pin: [78.36, 76],
      zh: [
        '边坡接地',
        '分别设置挖方和填方坡率。检查两侧是否留够边坡接回原地形的空间。'
      ],
      en: [
        'Tie-in',
        'Set cut and fill slopes separately. Allow enough width for the side slopes to meet the terrain.'
      ]
    },
    {
      box: [2, 85, 92, 11],
      pin: [78.36, 90.5],
      zh: [
        '生成地形道路',
        '快速预览只看布局和纵坡。点生成后才完整计算边坡和地形接缝。'
      ],
      en: [
        'Generate',
        'The planning preview shows layout and grade. Generation computes the final slopes and terrain seams.'
      ]
    }
  ],
  rsTerrainRoadGrade: [
    {
      box: [2, 13, 92, 10],
      pin: [78.36, 18],
      zh: [
        '切换高程模式',
        '切到限坡修整，下面的最大纵坡、路拱、平顺和锁定端点就可以编辑。'
      ],
      en: [
        'Switch mode',
        'Grade fitting enables maximum grade, crossfall, smoothing and endpoint locks.'
      ]
    },
    {
      box: [2, 23, 92, 9],
      pin: [78.36, 27.5],
      zh: [
        '采样与路口',
        '急弯处可以减小采样间距。图中用 2 米演示，并非随地形模式的初始值。'
      ],
      en: [
        'Sampling',
        'Reduce the spacing for tight bends. This example uses 2 m for illustration.'
      ]
    },
    {
      box: [2, 55, 92, 11],
      pin: [78.36, 60.5],
      zh: [
        '最大纵坡和路拱',
        '最大纵坡沿路线方向控制高差，双向路拱横坡控制从路中到两边的倾斜。'
      ],
      en: [
        'Grade and crown',
        'Grade applies along the alignment. Crossfall controls the fall from the crown to either side.'
      ]
    },
    {
      box: [2, 66, 92, 10],
      pin: [78.36, 71],
      zh: [
        '平顺与边坡',
        '先看纵断面的起伏，再调挖填坡率。1 比 1.5 表示每升降 1 米，水平方向展开 1.5 米。'
      ],
      en: [
        'Profile and slopes',
        'Check the profile, then size cut and fill slopes. A 1:1.5 slope spans 1.5 m horizontally per metre vertically.'
      ]
    },
    {
      box: [2, 76, 92, 8],
      pin: [78.36, 80],
      zh: [
        '接地与端点',
        '锁定端点会让两端接回原地形。路线太短又高差太大时，先检查长度和纵坡能否兼顾。'
      ],
      en: [
        'Ends and tie-in',
        'Locked ends meet the terrain. If the rise is large relative to length, check whether the grade is feasible.'
      ]
    }
  ],
  rsTerrainRoadCurves: [
    {
      box: [2, 13, 92, 8],
      pin: [78.36, 17],
      zh: [
        '弯道开关',
        '需要时开启弯道加宽。弯道超高需要先在第一页选限坡修整。'
      ],
      en: [
        'Curve options',
        'Enable widening as needed. Switch to grade fitting on the first page to enable superelevation.'
      ]
    },
    {
      box: [2, 21, 92, 11],
      pin: [78.36, 26.5],
      zh: [
        '幅度和过渡',
        '超高用百分比，加宽量和过渡长度用米。过渡长度也会影响路口高程衔接。'
      ],
      en: [
        'Amount and transition',
        'Superelevation is a percentage. Widening and transition length use metres. Transitions also affect junction levels.'
      ]
    },
    {
      box: [2, 34, 92, 9],
      pin: [78.36, 38.5],
      zh: ['附属设施', '可分别生成标线和护栏。只做地形对比时可关掉两项。'],
      en: [
        'Furniture',
        'Toggle markings and guardrails independently. Turn both off for a terrain-only comparison.'
      ]
    },
    {
      box: [2, 44, 92, 10],
      pin: [78.36, 49],
      zh: [
        '输出说明',
        '生成成功后原地形隐藏保留。需要做土方比较时，可以把它重新显示。'
      ],
      en: [
        'Output',
        'The original terrain is hidden on success. Show it again for a cut-and-fill comparison.'
      ]
    }
  ],
  rsTerrain: [
    {
      box: [2, 13, 44, 74],
      pin: [38.52, 50],
      zh: [
        '输入等高线',
        '左图是有实际高度的曲线。在侧视图确认各条线有高差，只有标高文字的平面图要先把线放到正确高度。'
      ],
      en: [
        'Contours',
        'Check heights in a side view. Move flat contours to their actual elevations before meshing.'
      ]
    },
    {
      box: [49, 15, 48, 70],
      pin: [88.84, 50],
      zh: [
        '生成网格',
        '右图是根据采样点生成的三角网格。检查边缘和山谷是否出现跨越空白区的长三角形。'
      ],
      en: [
        'Mesh',
        'Inspect the resulting triangles along edges and valleys for long faces spanning gaps in the data.'
      ]
    }
  ],
  rsTerrainEdit: [
    {
      box: [38, 34, 31, 33],
      pin: [40, 42],
      zh: [
        '闭合边界',
        '椭圆线圈出了需要整平的范围。调整前先从侧面核对边界所处的高度。'
      ],
      en: [
        'Boundary',
        'The ellipse defines the pad. Check its elevation from the side before editing.'
      ]
    },
    {
      box: [45, 44, 15, 16],
      pin: [57.45, 52],
      zh: [
        '场地内部',
        '这里用挖填模式形成平台。需要带侧壁和底面的凹坑时，在命令行改选 Hole。'
      ],
      en: [
        'Interior',
        'CutAndFill shapes a pad here. Use Hole for a recess with walls and a bottom.'
      ]
    },
    {
      box: [9, 15, 27, 68],
      pin: [31.41, 49],
      zh: [
        '周围坡面',
        '看平台与原山坡的过渡。高差相同时，较缓的放坡需要更大的水平空间。'
      ],
      en: [
        'Surrounding ground',
        'Inspect the tie-in. For the same rise, a gentler slope needs more horizontal space.'
      ]
    }
  ],
  rsRainFlowSimulation: [
    {
      box: [26, 1, 48, 30],
      pin: [65.84, 16],
      zh: [
        '雨水起点',
        '图中上方是一组 Rhino 点对象。先少选几个，确认在俯视图中落在地形范围内。'
      ],
      en: [
        'Start points',
        'The array above the terrain contains Rhino point objects. Start with a few inside the plan footprint.'
      ]
    },
    {
      box: [14, 34, 74, 50],
      pin: [75.42, 59],
      zh: [
        '地形和流线',
        '起点沿世界 Z 方向投到地形上，再沿局部下坡方向逐步前进。'
      ],
      en: [
        'Terrain and paths',
        'Points project along world Z onto the terrain and then advance downhill in steps.'
      ]
    },
    {
      box: [30, 53, 28, 37],
      pin: [53.24, 71.5],
      zh: [
        '汇集位置',
        '多条线靠拢的位置值得检查。要看上游贡献面积，转到地形分析里的汇流量。'
      ],
      en: [
        'Convergence',
        'Look for paths coming together. Use Flow Accumulation in Terrain Analysis for the upstream contributing area.'
      ]
    }
  ]
}
