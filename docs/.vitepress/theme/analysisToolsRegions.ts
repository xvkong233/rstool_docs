import type { Region } from './studioRegions'
export const analysisToolsTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsWindAnalysis: [
    { key: 'rsWindAnalysis', zh: '二维概念', en: 'Concept2D' },
    { key: 'rsWindAnalysisCFD', zh: '三维计算', en: 'EngineeringCFD' }
  ],
  rsAcousticAnalysis: [
    { key: 'rsAcousticAnalysis', zh: '场景', en: 'Scene' },
    { key: 'rsAcousticAnalysis1', zh: '材料', en: 'Materials' },
    { key: 'rsAcousticAnalysis2', zh: '计算', en: 'Compute' },
    { key: 'rsAcousticAnalysis3', zh: '结果', en: 'Results' }
  ],
  rsNoiseAnalysis: [
    { key: 'rsNoiseAnalysis', zh: '对象', en: 'Scene' },
    { key: 'rsNoiseAnalysis1', zh: '声源', en: 'Sources' },
    { key: 'rsNoiseAnalysis2', zh: '措施', en: 'Measures' },
    { key: 'rsNoiseAnalysis3', zh: '结果', en: 'Results' }
  ],
  rsViewshedAnalysis: [
    { key: 'rsViewshedAnalysis', zh: '建筑窗口', en: 'Windows' },
    { key: 'rsViewshedAnalysis2', zh: '多层对比', en: 'Tiers' },
    { key: 'rsViewshedAnalysis3', zh: '逐座热力图', en: 'Seat map' }
  ]
}
export const analysisToolsRegions: Record<string, Region[]> = {
  rsShadow: [
    {
      box: [3, 6, 43, 88],
      pin: [17, 32],
      zh: [
        '投影对象',
        '选择准备研究的楼栋，先确认底部相对世界 XY 平面的高度。'
      ],
      en: [
        'Objects',
        'Select buildings and check the base elevation relative to world XY.'
      ]
    },
    {
      box: [54, 6, 43, 88],
      pin: [82, 56],
      zh: [
        '逐时叠影',
        '扇形示意多时刻的阴影。真实方向取决于场地位置、日期和北向。'
      ],
      en: [
        'Overlaid shadows',
        'The fan illustrates successive shadows. Actual directions depend on location, date and north.'
      ]
    }
  ],
  rsSunlightAnalysisByGrid: [
    {
      box: [2, 1, 93, 15],
      pin: [29, 8.5],
      zh: ['遮挡物与范围', '选周围建筑作遮挡，再选闭合平面曲线圈住庭院。'],
      en: [
        'Geometry',
        'Choose surrounding buildings as obstacles and a closed planar curve around the courtyard.'
      ]
    },
    {
      box: [2, 17, 93, 27],
      pin: [71, 30.5],
      zh: [
        '网格与时间',
        '先用较粗网格和 30 分钟间隔试算。边界附近需要细看时再缩小网格。'
      ],
      en: [
        'Space and time',
        'Test a coarse grid at 30-minute intervals before refining near shadow edges.'
      ]
    },
    {
      box: [2, 44, 93, 23],
      pin: [35, 55.5],
      zh: ['输出', '看整体分布用分析网格。改用文字时，可限制标注数量。'],
      en: [
        'Output',
        'Use a mesh to see overall patterns or text with a label limit to avoid crowding.'
      ]
    },
    {
      box: [2, 67, 93, 19],
      pin: [74, 76.5],
      zh: [
        '图例和太阳',
        '比较两版总图时固定图例上限，并核对地点、日期和北向。'
      ],
      en: [
        'Legend and sun',
        'Fix the legend maximum and check location, date and north before comparing plans.'
      ]
    },
    {
      box: [44, 88, 53, 5.4],
      pin: [53, 90.7],
      zh: ['预览与生成', '先计算预览，再生成结果。更换对象后重新计算。'],
      en: [
        'Preview and create',
        'Calculate a preview before creating results. Recalculate after changing objects.'
      ]
    }
  ],
  rsSunlightAnalysisByMesh: [
    {
      box: [2, 1, 93, 18],
      pin: [28, 10],
      zh: [
        '分析网格',
        '先选要读数的网格，例如立面。周边楼栋作为可选遮挡物另选。'
      ],
      en: [
        'Test meshes',
        'Pick the meshes to evaluate, such as facades. Select surrounding buildings separately as obstacles.'
      ]
    },
    {
      box: [2, 20, 93, 25],
      pin: [72, 32.5],
      zh: [
        '分析日期和时段',
        '同一建筑做季节比较时，保持时段、间隔和采样位置一致。'
      ],
      en: [
        'Time period',
        'When comparing seasons keep hours, interval and sample locations consistent.'
      ]
    },
    {
      box: [2, 45, 93, 23],
      pin: [29, 56.5],
      zh: [
        '网格采样',
        '顶点采样可以做颜色平滑。要逐个三角面检查，选三角面中心。'
      ],
      en: [
        'Sampling',
        'Vertex samples allow smoothing. Use triangle centres for individual faces.'
      ]
    },
    {
      box: [2, 68, 93, 20],
      pin: [68, 78],
      zh: [
        '太阳设置',
        '检查图例、统计阈值和 Sun 位置。向下滚动还可以查看太阳轨迹。'
      ],
      en: [
        'Sun settings',
        'Check legend, area threshold and sun location. Scroll for the solar path.'
      ]
    },
    {
      box: [44, 86.5, 53, 6],
      pin: [56, 89.5],
      zh: ['计算', '先预览，检查背向太阳的区域，再决定是否生成。'],
      en: [
        'Compute',
        'Preview and check surfaces facing away from the sun before creating output.'
      ]
    }
  ],
  rsIndoorIlluminance: [
    {
      box: [3, 2, 91, 20],
      pin: [28, 12],
      zh: [
        '房间与玻璃',
        '选分析区域、窗玻璃和围护遮挡。不同透光性能的玻璃分组填写。'
      ],
      en: [
        'Room and glazing',
        'Select the analysis area, glazing and enclosure. Group glass by transmittance.'
      ]
    },
    {
      box: [3, 22, 91, 33],
      pin: [72, 38.5],
      zh: [
        '分析模式',
        '图中是采光系数，用百分数读。时点照度要先核对太阳日期和时刻。'
      ],
      en: [
        'Mode',
        'Daylight factor is a percentage. For point-in-time illuminance check the date and time first.'
      ]
    },
    {
      box: [3, 56, 91, 17],
      pin: [31, 64.5],
      zh: [
        '工作面',
        '图中在 0.8 米高处采样，适合比较桌面附近的采光。检查墙边距后再算。'
      ],
      en: [
        'Workplane',
        'The 0.8 m workplane is useful for desk-level comparisons. Check the wall offset.'
      ]
    },
    {
      box: [3, 74, 91, 19],
      pin: [70, 83.5],
      zh: [
        '反射率',
        '按顶棚、墙面、地面分别输入。比较开窗方案时保持材料一致。'
      ],
      en: [
        'Reflectance',
        'Enter ceiling, wall and floor values. Hold them constant when comparing openings.'
      ]
    },
    {
      box: [24, 89.7, 73, 4.6],
      pin: [37, 92],
      zh: ['计算', '先看预览和统计，满意后生成结果。'],
      en: [
        'Calculate',
        'Check the preview and statistics before creating results.'
      ]
    }
  ],
  rsSolarFocusRiskSimulation: [
    {
      box: [2, 1, 96, 23],
      pin: [68, 12.5],
      zh: [
        '累计量',
        '先决定比较热量密度还是反射时间。缩短时间间隔可以更细地追踪移动亮斑。'
      ],
      en: [
        'Output quantity',
        'Choose heat density or reflection time. Shorter intervals track moving patches more closely.'
      ]
    },
    {
      box: [2, 23, 96, 18],
      pin: [24, 32],
      zh: [
        '大气条件',
        '核对海拔和大气清晰度。同一场地做形体对比时保持两项一致。'
      ],
      en: [
        'Atmosphere',
        'Check altitude and clarity. Keep both consistent for massing studies on one site.'
      ]
    },
    {
      box: [2, 42, 96, 16],
      pin: [75, 50],
      zh: ['色带', '先看分布，再查高值区，避免把颜色平滑理解为反射减弱。'],
      en: [
        'Colour scale',
        'Inspect high values. Colour smoothing does not reduce reflected energy.'
      ]
    },
    {
      box: [2, 59, 96, 29],
      pin: [30, 73.5],
      zh: [
        '太阳信息',
        '确认日期、经纬度和时区，地点有误时打开 Rhino 太阳设置。'
      ],
      en: [
        'Sun data',
        'Verify date, coordinates and time zone. Open Rhino sun settings for corrections.'
      ]
    },
    {
      box: [2, 86.1, 96, 6.2],
      pin: [36, 89.2],
      zh: [
        '保留接收面',
        '默认生成分析副本。核对对象后再决定要不要替换接收网格。'
      ],
      en: [
        'Preserve receivers',
        'Keep the default copy unless you have verified which receiver meshes to replace.'
      ]
    }
  ],
  rsVisibilityAnalysis: [
    {
      box: [2, 1, 95, 21],
      pin: [28, 11.5],
      zh: [
        '观察关系',
        '要看的是目标，站在哪里看由观察面决定。中间的楼栋或围墙作为遮挡物。'
      ],
      en: [
        'Line of sight',
        'Pick what is seen as the target and where you stand as the observer surface. Add intervening objects as occluders.'
      ]
    },
    {
      box: [2, 23, 95, 25],
      pin: [68, 35.5],
      zh: [
        '分析模式',
        '观察面模式看哪里视线好，被观察建筑模式看哪些立面更容易被看到。'
      ],
      en: [
        'Mode',
        'Observer mode rates viewing positions. Target mode shows which facade areas are more visible.'
      ]
    },
    {
      box: [2, 49, 95, 14],
      pin: [37, 56],
      zh: [
        '法线筛选',
        '开启朝向限制前检查网格法线，否则可能把要看的面排除掉。'
      ],
      en: [
        'Normal filters',
        'Check mesh normals before excluding faces that point away from each other.'
      ]
    },
    {
      box: [2, 86.2, 95, 6.2],
      pin: [43, 89.3],
      zh: [
        '生成副本',
        '保留输入做下一轮对照。勾选替换前先确认当前模式的着色对象。'
      ],
      en: [
        'Create a copy',
        'Keep the inputs for another run. Check which mesh is coloured before choosing replacement.'
      ]
    }
  ],
  rsWindAnalysis: [
    {
      box: [2, 1, 96, 12],
      pin: [25, 7],
      zh: ['建筑与边框', '框选街区外缘，检查边框所在平面是否穿过要看的通道。'],
      en: [
        'Buildings and boundary',
        'Enclose the district and check that the plane intersects the passage of interest.'
      ]
    },
    {
      box: [2, 14, 94, 20],
      pin: [72, 24],
      zh: [
        '计算模式',
        '选单风向和 Concept2D 快速比较体量。细调前先选预设，预设会重设网格和步数。'
      ],
      en: [
        'Solver',
        'Use a single direction and Concept2D for quick comparisons. Choose a preset before tuning because it resets resolution and steps.'
      ]
    },
    {
      box: [2, 35, 94, 32],
      pin: [41, 51],
      zh: ['吹向', '图中箭头向东。输入风吹去的方向，0° 向东，90° 向北。'],
      en: [
        'Direction',
        'The arrow points east. Enter the direction the wind travels towards, with 0 degrees east and 90 north.'
      ]
    },
    {
      box: [2, 68, 96, 12],
      pin: [73, 74],
      zh: ['计算与写入', '先看临时预览。确认切片和图例后，再写入当前文档。'],
      en: [
        'Compute and bake',
        'Review the temporary slice and legend before baking to the document.'
      ]
    },
    {
      box: [2, 81, 96, 18],
      pin: [29, 90],
      zh: ['状态', '看是否达到步数上限，注意二维结果无法说明三维下洗。'],
      en: [
        'Status',
        'Check the step limit. A planar run cannot describe three-dimensional downwash.'
      ]
    }
  ],
  rsWindAnalysisCFD: [
    {
      box: [2, 14, 94, 20],
      pin: [32, 24],
      zh: ['三维模式', '切换到 EngineeringCFD，研究建筑高度和绕流的影响。'],
      en: [
        '3D mode',
        'Choose EngineeringCFD to study the effects of building height and flow around volumes.'
      ]
    },
    {
      box: [2, 34, 94, 11],
      pin: [74, 39.5],
      zh: ['场景提示', '先检查几何和当前预设的限制，快速预览适合比较趋势。'],
      en: [
        'Scope',
        'Review geometry warnings and preset limits. Quick previews are for comparing trends.'
      ]
    },
    {
      box: [2, 45, 94, 15],
      pin: [30, 52.5],
      zh: [
        '通道与网格',
        '填写关注的窄通道宽度，核对推荐尺寸。输出采样加密不能补回漏掉的障碍。'
      ],
      en: [
        'Gaps and resolution',
        'Set the narrowest passage of interest and review sizing. Denser output cannot recover missing obstacles.'
      ]
    },
    {
      box: [2, 60, 94, 8],
      pin: [73, 64],
      zh: [
        '固体检查',
        '先检查体素是否堵住通道或漏掉薄墙。诊断颜色代表几何覆盖。'
      ],
      en: [
        'Solids check',
        'Inspect blocked gaps and missing thin walls before solving. Diagnostic colours represent geometry coverage.'
      ]
    },
    {
      box: [2, 68, 96, 30],
      pin: [34, 83],
      zh: [
        '读结果',
        '先核对计算状态和告警，再读风速。灰色区域可能没有有效采样。'
      ],
      en: [
        'Review',
        'Check progress and warnings before reading speeds. Grey areas may lack valid samples.'
      ]
    }
  ],
  rsIndoorWindAnalysis: [
    {
      box: [2, 2, 94, 35],
      pin: [34, 19.5],
      zh: [
        '室内空气',
        '先选封闭的空气体积。外窗放在外边界上，相邻房间之间的门归入连通口。'
      ],
      en: [
        'Room air',
        'Select closed air volumes. Place external windows on the envelope and connecting doors on shared boundaries.'
      ]
    },
    {
      box: [2, 38, 94, 17],
      pin: [76, 46.5],
      zh: [
        '示例',
        '默认案例能演示房间和开口的关系。试完可返回原输入，注意示例会添加几何。'
      ],
      en: [
        'Example',
        'The example shows rooms and openings. It can add geometry. Return to your previous inputs after exploring.'
      ]
    },
    {
      box: [2, 56, 94, 20],
      pin: [31, 66],
      zh: [
        '自然通风',
        '设置风吹向的角度与参考风速，下滚检查体素能否分辨较小的窗洞。'
      ],
      en: [
        'Ventilation',
        'Set wind direction and speed. Scroll to verify that voxels can resolve small openings.'
      ]
    },
    {
      box: [2, 80, 94, 19],
      pin: [70, 89.5],
      zh: [
        '检查输入',
        '先点检查室内输入，通过后再计算。需要留图时写入速度切片。'
      ],
      en: [
        'Validate',
        'Check the indoor inputs first, then solve. Bake the speed slice if needed.'
      ]
    }
  ],
  rsAcousticAnalysis: [
    {
      box: [3, 5, 92, 36],
      pin: [66, 23],
      zh: [
        '示例剧场',
        '想熟悉操作时先在空文档试示例。高质量会增加射线数和等待时间。'
      ],
      en: [
        'Example theatre',
        'Try the example in an empty document. Higher quality increases the ray count and waiting time.'
      ]
    },
    {
      box: [3, 41, 92, 17],
      pin: [29, 49.5],
      zh: [
        '房间与声源',
        '选封闭的室内空气体积，再加反射板或家具，最后放声源。'
      ],
      en: [
        'Room and sources',
        'Select the closed room air volume, then reflectors or furniture and finally sound sources.'
      ]
    },
    {
      box: [3, 59, 92, 28],
      pin: [72, 73],
      zh: ['声功率', '填写各频带的声功率，检查指向性，再向下设置接收点。'],
      en: [
        'Sound power',
        'Set power by frequency band and check directivity. Scroll for receiver placement.'
      ]
    },
    {
      box: [2, 89.8, 96, 4.6],
      pin: [16, 92.1],
      zh: ['开始模拟', '材料和计算设置确认后运行，结束后到结果页看接收点。'],
      en: [
        'Simulate',
        'Check materials and computation settings before running. Inspect receivers in Results.'
      ]
    }
  ],
  rsAcousticAnalysis1: [
    {
      box: [4, 6, 90, 12],
      pin: [38, 12],
      zh: ['目标面', '按实际做法选择要修改的面，再选相近的材料预设。'],
      en: [
        'Surface',
        'Choose surfaces with a common finish and a matching preset.'
      ]
    },
    {
      box: [4, 18, 90, 27],
      pin: [71, 31.5],
      zh: [
        '六频带',
        '分别输入低频到高频的吸声系数。比较两种墙面材料时保持声源一致。'
      ],
      en: [
        'Six bands',
        'Set absorption from low to high frequencies. Keep sources unchanged across material tests.'
      ]
    },
    {
      box: [4, 45, 90, 12],
      pin: [29, 51],
      zh: ['应用', '核对散射和开放出口设置，点应用到目标面保存这组参数。'],
      en: [
        'Apply',
        'Check scattering and open exits. Apply the settings to the selected surfaces.'
      ]
    }
  ],
  rsAcousticAnalysis2: [
    {
      box: [4, 6, 90, 14],
      pin: [67, 13],
      zh: [
        '射线与追踪',
        '先小规模试算，再加大每声源射线数。混响尾部不足时检查追踪时长。'
      ],
      en: [
        'Tracing',
        'Test with fewer rays first. Increase rays per source and check duration if the decay tail is cut off.'
      ]
    },
    {
      box: [4, 20, 90, 27],
      pin: [31, 33.5],
      zh: [
        '接收与反射',
        '检查接收球半径和反射次数。方案对照时保持这些参数一致。'
      ],
      en: [
        'Receivers and reflections',
        'Check receiver radius and reflection count. Use matching values for comparisons.'
      ]
    },
    {
      box: [4, 47, 90, 17],
      pin: [68, 55.5],
      zh: ['统计估算', '先用统计混响估计追踪时长，再决定是否进行完整模拟。'],
      en: [
        'Estimate',
        'Use the statistical estimate to choose a tracing duration before a full simulation.'
      ]
    }
  ],
  rsAcousticAnalysis3: [
    {
      box: [4, 6, 90, 18],
      pin: [29, 15],
      zh: ['选择读数', '指定声源、座位、频带和指标。对比同一座位时只换方案。'],
      en: [
        'Readout',
        'Choose a source, receiver, band and metric. Hold them fixed to compare options.'
      ]
    },
    {
      box: [4, 24, 90, 22],
      pin: [72, 35],
      zh: [
        '路径与基线',
        '显示到所选接收点的路径。有基线后可看当前方案与基线的差值。'
      ],
      en: [
        'Paths and baseline',
        'Display paths to a receiver. Load a baseline for differences against the current design.'
      ]
    },
    {
      box: [4, 46, 90, 38],
      pin: [33, 65],
      zh: [
        '时间曲线',
        '模拟完成后检查能量衰减曲线与稳定性，留意采样不足的频带。'
      ],
      en: [
        'Time curves',
        'Review energy decay and stability after solving. Check for under-sampled bands.'
      ]
    }
  ],
  rsNoiseAnalysis: [
    {
      box: [2, 5, 95, 16],
      pin: [29, 13],
      zh: [
        '分析范围',
        '选要着色的建筑，再把周边楼栋作为遮挡。试演示案例时建议先开空文档。'
      ],
      en: [
        'Scene',
        'Select buildings to colour and surrounding obstacles. Use a blank document for the demo.'
      ]
    },
    {
      box: [2, 21, 95, 19],
      pin: [69, 30.5],
      zh: ['立面采样', '间距控制采样疏密，偏移决定接收点离外墙多远。'],
      en: [
        'Facade sampling',
        'Spacing controls density. Offset sets the receiver distance from the wall.'
      ]
    },
    {
      box: [2, 40, 95, 21],
      pin: [32, 50.5],
      zh: ['时段与气象', '核对分析时长、温湿度与空气吸收，应用后检查输入。'],
      en: [
        'Period and weather',
        'Review duration, temperature, humidity and air absorption. Apply and validate.'
      ]
    }
  ],
  rsNoiseAnalysis1: [
    {
      box: [2, 5, 94, 15],
      pin: [69, 12.5],
      zh: ['新增声源', '道路可选曲线，单台设备可指定点位。选好预设再添加。'],
      en: [
        'Add a source',
        'Use a curve for a road or a point for equipment. Pick the preset before adding.'
      ]
    },
    {
      box: [2, 20, 94, 36],
      pin: [32, 38],
      zh: [
        '输入依据',
        '核对声级类型、参考距离和运行比例，避免混用不同测距的读数。'
      ],
      en: [
        'Reference data',
        'Check level type, reference distance and duty factor before comparing readings.'
      ]
    },
    {
      box: [2, 56, 94, 26],
      pin: [72, 69],
      zh: ['应用声源', '有实测数据时拾取参考点，再应用到当前声源。'],
      en: [
        'Apply',
        'For measured data pick the reference point and apply settings to the current source.'
      ]
    }
  ],
  rsNoiseAnalysis2: [
    {
      box: [2, 5, 94, 14],
      pin: [30, 12],
      zh: ['措施归属', '先在结果页选方案。区分已有措施和当前方案新增措施。'],
      en: [
        'Assignment',
        'Choose a scenario in Results. Separate baseline measures from scenario additions.'
      ]
    },
    {
      box: [2, 19, 94, 18],
      pin: [74, 28],
      zh: ['屏障和绿化', '选择现成模型，或用曲线和高度定义屏障。'],
      en: [
        'Screens and planting',
        'Pick existing geometry or define a screen from a curve and height.'
      ]
    },
    {
      box: [2, 37, 94, 35],
      pin: [32, 54.5],
      zh: ['检查措施', '检查启用状态、高度和相关参数，再点应用并预览。'],
      en: [
        'Check measures',
        'Check enabled status, height and properties, then apply and preview.'
      ]
    }
  ],
  rsNoiseAnalysis3: [
    {
      box: [2, 5, 94, 24],
      pin: [65, 17],
      zh: ['方案管理', '复制方案，只改一项措施，方便判断变化来自哪里。'],
      en: [
        'Scenarios',
        'Duplicate a scenario and change a single measure to isolate its effect.'
      ]
    },
    {
      box: [2, 30, 94, 24],
      pin: [31, 42],
      zh: ['显示和统计', '查看方案声级或降噪量，比较时用同一色标。'],
      en: [
        'Display',
        'Choose scenario levels or reductions. Use the same scale for comparisons.'
      ]
    },
    {
      box: [2, 55, 94, 17],
      pin: [73, 63.5],
      zh: [
        '查点和导出',
        '查看建筑上某点的声源贡献。需要复核时导出全部方案 CSV。'
      ],
      en: [
        'Inspect and export',
        'Check source contributions at a sample and export all scenarios to CSV.'
      ]
    }
  ],
  rsViewshedAnalysis: [
    {
      box: [2, 1, 94, 10],
      pin: [45, 6],
      zh: [
        '分析对象',
        '建筑窗口看目标可见率。体育场看台、多层对比和逐座热力图用于看台研究。'
      ],
      en: [
        'Study type',
        'Use Windows for target visibility. The remaining pages study stands, tiers and seats.'
      ]
    },
    {
      box: [2, 11, 94, 31],
      pin: [29, 26.5],
      zh: [
        '三组网格',
        '分析网格代表观察位置，目标是想看见的对象，遮挡物按需要另选。'
      ],
      en: [
        'Three roles',
        'The test mesh represents viewpoints. Pick targets and optional occluding meshes separately.'
      ]
    },
    {
      box: [2, 43, 94, 40],
      pin: [72, 63],
      zh: ['方向与距离', '最大距离为 0 时不限距离。只算正面时检查分析面法线。'],
      en: [
        'Direction and range',
        'Zero means unlimited range. Check normals for front-facing analysis.'
      ]
    },
    {
      box: [45, 82.5, 54, 7.8],
      pin: [68, 86.4],
      zh: ['生成', '默认保留分析网格，生成带可见率的副本。'],
      en: [
        'Generate',
        'Create a coloured copy while retaining the analysis mesh by default.'
      ]
    }
  ],
  rsViewshedAnalysis2: [
    {
      box: [2, 4, 96, 12],
      pin: [30, 10],
      zh: ['方案', '选择方案，加载或加入剖面数据后再比较。'],
      en: [
        'Scheme',
        'Choose a scheme and load or add section data for comparison.'
      ]
    },
    {
      box: [2, 29, 96, 17],
      pin: [73, 37.5],
      zh: ['评价条件', '共用目标和视线条件，避免不同层使用不同评价基准。'],
      en: ['Criteria', 'Use the same target and viewing criteria across tiers.']
    },
    {
      box: [2, 82, 96, 16],
      pin: [32, 90],
      zh: ['输出', '复核各层的结果，再导出对比或生成选中方案。'],
      en: [
        'Output',
        'Review tier results before exporting the comparison or generating a selected scheme.'
      ]
    }
  ],
  rsViewshedAnalysis3: [
    {
      box: [2, 5, 96, 15],
      pin: [68, 12.5],
      zh: ['输入', '先选择座位和视线目标，检查当前识别的座位数量。'],
      en: [
        'Inputs',
        'Choose seats and viewing targets and check the detected seat count.'
      ]
    },
    {
      box: [2, 21, 96, 22],
      pin: [29, 32],
      zh: ['座位尺寸', '按座距沿排线分座。输入本身已经是眼位时，加眼高填 0。'],
      en: [
        'Seat geometry',
        'Divide rows by seat pitch. Set added eye height to zero for existing eye points.'
      ]
    },
    {
      box: [2, 83, 96, 16],
      pin: [73, 91],
      zh: ['结果', '检查逐座结果和场景对比，再导出数据或热力图。'],
      en: [
        'Review',
        'Inspect seat results and scenario comparisons before exporting data or a heatmap.'
      ]
    }
  ],
  rsStructuralAnalysis: [
    {
      box: [2, 2, 96, 15],
      pin: [27, 9.5],
      zh: [
        '杆件与支座',
        '选直线或折线。支座点应落在节点上，交叉处需要连接时先分段。'
      ],
      en: [
        'Members and supports',
        'Select lines or polylines. Place supports at nodes and split intersections that must connect.'
      ]
    },
    {
      box: [2, 17, 96, 17],
      pin: [72, 25.5],
      zh: ['节点荷载', '先填下方的力分量再添加荷载，点选承力节点。'],
      en: [
        'Nodal loads',
        'Set force components below, then add loads at the desired nodes.'
      ]
    },
    {
      box: [2, 36, 96, 21],
      pin: [29, 46.5],
      zh: [
        '单位',
        '弹性模量用 GPa，面积用平方毫米，力用 kN。负 Fz 表示沿 Z 轴向下。'
      ],
      en: [
        'Units',
        'Use GPa for modulus, square millimetres for area and kN for force. Negative Fz acts downward.'
      ]
    },
    {
      box: [2, 58, 96, 21],
      pin: [69, 68.5],
      zh: [
        '结果显示',
        '对照原形与放大后的变形，再切到轴力或反力。放大倍数只影响显示。'
      ],
      en: [
        'Results',
        'Compare the original with exaggerated deflection, then inspect axial forces or reactions. The scale only affects display.'
      ]
    },
    {
      box: [48, 90, 51, 4.4],
      pin: [55, 92.2],
      zh: ['分析与生成', '先运行分析，查看提示并检查约束，确认后再生成结果。'],
      en: [
        'Solve',
        'Run the analysis, inspect warnings and restraints, then generate results.'
      ]
    }
  ]
}
