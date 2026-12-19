import type { Region } from './studioRegions'
export const physicsTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsCirclePacking: [
    { key: 'rsCirclePacking', zh: '布点', en: 'Points' },
    { key: 'rsCirclePackingRadius', zh: '半径与贴图', en: 'Radii and texture' },
    { key: 'rsCirclePackingSolver', zh: '模拟', en: 'Simulation' }
  ]
}
export const physicsRegions: Record<string, Region[]> = {
  rsBubble: [
    {
      box: [3, 8, 43, 83],
      pin: [10, 45],
      zh: [
        '固定边缘',
        '左侧是带裸边的平网格。外圈顶点保持原位，中间需要足够的网格分段。'
      ],
      en: [
        'Fixed rim',
        'The flat mesh has an open perimeter. Its rim stays put, so provide enough interior vertices.'
      ]
    },
    {
      box: [54, 8, 43, 83],
      pin: [77, 33],
      zh: [
        '鼓起的网格',
        '右侧以 1.5 米为目标高度。看四边和中央的高差，就能判断鼓起程度。'
      ],
      en: [
        'Raised mesh',
        'This run targets 1.5 m. Compare the centre with the fixed perimeter to judge the rise.'
      ]
    }
  ],
  rsMembrane: [
    {
      box: [4, 7, 90, 24],
      pin: [26, 19],
      zh: [
        '输入',
        '先选网格，再选至少两个独立的点对象作为锚点。试做雨棚可先用四角。'
      ],
      en: [
        'Inputs',
        'Pick a mesh and at least two point objects as anchors. Start with four corners for a canopy.'
      ]
    },
    {
      box: [4, 40, 90, 16],
      pin: [73, 48],
      zh: [
        '弹力与重力',
        '固定锚点位置，只调重力观察下垂。再调弹力，看边缘收缩了多少。'
      ],
      en: [
        'Forces',
        'Keep the anchors fixed and vary gravity to see the sag. Change elasticity to compare edge contraction.'
      ]
    },
    {
      box: [4, 56, 90, 15],
      pin: [34, 63.5],
      zh: ['实时预览', '隐藏原始网格，避免两层网格挡住彼此。'],
      en: [
        'Preview',
        'Hide the source if the overlapping meshes make the new shape hard to read.'
      ]
    },
    {
      box: [48, 78, 49, 9.8],
      pin: [56, 82.9],
      zh: ['生成', '重置后可以再试，满意时点生成把膜面写入文档。'],
      en: [
        'Generate',
        'Reset to test another shape. Generate adds the membrane to the document.'
      ]
    }
  ],
  rsCirclePacking: [
    {
      box: [2, 1, 92, 7],
      pin: [73, 4],
      zh: [
        '选择目标',
        '先选承载圆的几何。切回视口检查选中范围是否包括所有要铺圆的面。'
      ],
      en: [
        'Select targets',
        'Pick the supporting geometry and check that the selection covers every desired face.'
      ]
    },
    {
      box: [3, 17, 90, 18],
      pin: [31, 29],
      zh: [
        '点来源',
        '先用表面随机布点。想让圆从指定位置出发，切到手动并选点物件。'
      ],
      en: [
        'Point source',
        'Start with random points on the surface or switch to manual mode to specify starting points.'
      ]
    },
    {
      box: [4, 34, 88, 9],
      pin: [76, 38],
      zh: ['重新布点', '保持种子可复现同一布局。想换一版，改种子再看预览。'],
      en: [
        'Regenerate',
        'Keep the seed to reproduce a layout or change it to explore another distribution.'
      ]
    },
    {
      box: [2, 65, 93, 21],
      pin: [36, 75],
      zh: [
        '进度',
        '查看圆数和当前迭代。点重置模拟可以重新观察圆心散开的过程。'
      ],
      en: [
        'Progress',
        'Watch the circle and iteration counts. Reset to inspect how the centres spread.'
      ]
    },
    {
      box: [3, 86.3, 46, 6],
      pin: [18, 89.3],
      zh: ['生成曲线', '把当前分布写成圆曲线，然后关闭面板。'],
      en: [
        'Bake curves',
        'Write the current arrangement as curves and close the panel.'
      ]
    }
  ],
  rsCirclePackingRadius: [
    {
      box: [3, 18, 87, 9],
      pin: [67, 22.5],
      zh: [
        '自动尺寸与边界',
        '自动尺寸会参考面积和点数。防止圆越过孔洞时勾选边界限制。'
      ],
      en: [
        'Sizing and boundaries',
        'Automatic sizing uses area and count. Enable boundary constraints to keep openings clear.'
      ]
    },
    {
      box: [4, 27, 89, 11],
      pin: [31, 32.5],
      zh: [
        '半径范围',
        '手动改半径会停用自动估算。预览拥挤时，先缩小最大半径。'
      ],
      en: [
        'Radius range',
        'Editing a radius disables automatic sizing. Reduce the maximum if the layout looks crowded.'
      ]
    },
    {
      box: [3, 38, 90, 13],
      pin: [76, 44.5],
      zh: ['半径来源', '从随机切到贴图模式后，可刷新目标的漫反射贴图。'],
      en: [
        'Radius source',
        'Switch from random radii to texture control and refresh the target’s diffuse map.'
      ]
    },
    {
      box: [3, 51, 90, 13],
      pin: [36, 57.5],
      zh: ['灰度', '默认黑色对应小圆，白色对应大圆。反转黑白可以交换两端。'],
      en: [
        'Grayscale',
        'Black maps to small circles and white to large ones. Invert to swap the two.'
      ]
    }
  ],
  rsCirclePackingSolver: [
    {
      box: [3, 18, 92, 6],
      pin: [75, 21],
      zh: ['松弛力度', '控制每步调整圆心的力度。变化过猛时先调低。'],
      en: [
        'Relaxation',
        'Controls the amount of movement per step. Lower it if circles jump too far.'
      ]
    },
    {
      box: [3, 24, 92, 6],
      pin: [26, 27],
      zh: ['迭代上限', '1500 是起始设置，达到上限就停止推进。'],
      en: [
        'Iteration limit',
        'The initial limit is 1,500 iterations. Progress stops when it is reached.'
      ]
    },
    {
      box: [3, 31, 92, 33],
      pin: [62, 47.5],
      zh: ['每帧步数', '数值越高，每次刷新前计算得越多。预览卡顿时调低。'],
      en: [
        'Steps per frame',
        'Higher values do more work per redraw. Lower this if preview becomes sluggish.'
      ]
    }
  ],
  rsClothFluttering: [
    {
      box: [3, 3, 94, 19],
      pin: [29, 12.5],
      zh: [
        '布料与锚点',
        '选一块网格，用几个点固定上沿。要绕过栏杆等物体，再选固定物体。'
      ],
      en: [
        'Cloth and anchors',
        'Pick a mesh and pin its top edge with point objects. Add fixed objects for contact with railings or other obstacles.'
      ]
    },
    {
      box: [3, 24, 94, 23],
      pin: [77, 35.5],
      zh: [
        '风与重力',
        '风力预设会填写风力和阵风。拾取风向时，从来风一侧点向布料。'
      ],
      en: [
        'Wind and gravity',
        'A preset fills strength and gust. Pick two points from the upwind side towards the cloth.'
      ]
    },
    {
      box: [3, 48, 94, 23],
      pin: [28, 59.5],
      zh: [
        '物理参数',
        '容易折叠时试着加大抗弯曲。重点观察边角拉长和相邻布片的接触。'
      ],
      en: [
        'Cloth behaviour',
        'Increase bending resistance for fewer folds. Watch stretched corners and contact between pieces.'
      ]
    },
    {
      box: [3, 73, 94, 9],
      pin: [73, 77.5],
      zh: [
        '固定物体接触',
        '布料悬在物体表面上方时，先核对接触间距和模型单位。'
      ],
      en: [
        'Collider contact',
        'If cloth floats above a surface, check the contact gap against the model units.'
      ]
    },
    {
      box: [53, 90, 45, 4.4],
      pin: [72, 92.2],
      zh: ['模拟与 Bake', '等布料摆到需要的位置，再用 Bake 留下这一刻的网格。'],
      en: [
        'Simulate and bake',
        'Wait for a useful shape and bake that instant as a mesh.'
      ]
    }
  ],
  rsFluidSimulation: [
    {
      box: [2, 1, 92, 19],
      pin: [14, 5],
      zh: [
        '发射器',
        '喷泉用点喷口，沿一整条水帘出水用面喷口，模拟落雨则设降雨区域。'
      ],
      en: [
        'Emitters',
        'Use a point for a jet, a face for a curtain of water or a rain area for rainfall.'
      ]
    },
    {
      box: [2, 21, 92, 23],
      pin: [75, 32.5],
      zh: [
        '出水方式',
        '先在列表选喷口，再应用预设。写有「重置」的按钮会重新开始模拟。'
      ],
      en: [
        'Flow presets',
        'Select an emitter before applying a preset. A reset action restarts the simulation.'
      ]
    },
    {
      box: [2, 44, 92, 14],
      pin: [30, 51],
      zh: [
        '碰撞和范围',
        '水槽要选作碰撞物。模拟 Box 限定计算范围，水可以离开它。'
      ],
      en: [
        'Collisions and domain',
        'Pick the basin as a collider. The box limits the calculation and lets water leave it.'
      ]
    },
    {
      box: [2, 60, 92, 19],
      pin: [77, 69.5],
      zh: [
        '求解与精度',
        '先用标准细节，保留自动匹配。水柱断开时检查间距和粒子预算。'
      ],
      en: [
        'Solver and detail',
        'Start with standard detail and automatic spacing. Check spacing and budget if jets break up.'
      ]
    },
    {
      box: [2, 88.4, 92, 5.2],
      pin: [46, 91],
      zh: ['播放与单步', '单步看出水方向，播放检查落点。暂停后再生成网格。'],
      en: [
        'Playback',
        'Step to check the jet direction, play to inspect the landing point and pause to create a mesh.'
      ]
    }
  ],
  rsWaveSimulation: [
    {
      box: [2, 1, 93, 15],
      pin: [22, 8.5],
      zh: ['水面范围', '先定水平边界。桥墩穿过水面时可选它作碰撞物。'],
      en: [
        'Water extent',
        'Define a horizontal boundary. Pick a pier as an obstacle where it intersects the water.'
      ]
    },
    {
      box: [2, 17, 93, 13],
      pin: [74, 23.5],
      zh: ['效果与水位', '从湖面或海洋预设起步，核对水位在世界 Z 轴上的位置。'],
      en: [
        'Preset and level',
        'Start with a lake or ocean preset. Check the water elevation along world Z.'
      ]
    },
    {
      box: [2, 30, 93, 20],
      pin: [39, 40],
      zh: [
        '波形',
        '波高决定起伏，主波长决定相邻波峰的间距，方向控制波纹走向。'
      ],
      en: [
        'Wave shape',
        'Height controls relief, wavelength sets crest spacing and direction sets travel.'
      ]
    },
    {
      box: [2, 51, 93, 15],
      pin: [77, 58.5],
      zh: [
        '细节',
        '下滚查看小波纹、涟漪和飞溅设置。先看主波形，再加局部效果。'
      ],
      en: [
        'Detail',
        'Scroll for finer ripples and spray. Establish the main waves before adding local effects.'
      ]
    },
    {
      box: [2, 67, 96, 11],
      pin: [31, 72.5],
      zh: ['输出', '单步找合适的波峰，暂停后生成水面与飞溅。'],
      en: [
        'Output',
        'Step to the desired crest and pause before generating the surface and spray.'
      ]
    }
  ],
  rsBoids: [
    {
      box: [3, 3, 93, 27],
      pin: [33, 16.5],
      zh: ['边界与发射', '先绘制边界盒。可在盒内指定发射面、障碍或吸引源。'],
      en: [
        'Bounds and emitters',
        'Draw the box first. Optionally set an emitter, obstacles or attractors within it.'
      ]
    },
    {
      box: [3, 31, 93, 22],
      pin: [75, 42],
      zh: [
        '群体行为',
        '分离让个体散开，对齐让方向趋同，聚集把分散的个体拉回群体。'
      ],
      en: [
        'Flocking',
        'Separation spreads neighbours apart, alignment matches headings and cohesion brings the group together.'
      ]
    },
    {
      box: [3, 54, 93, 15],
      pin: [33, 61.5],
      zh: [
        '速度与避障',
        '急转太多时降低最大力。加了吸引源还要给吸引力设非零值。'
      ],
      en: [
        'Steering',
        'Reduce maximum force for gentler turns. Set a nonzero attraction weight when using attractors.'
      ]
    },
    {
      box: [3, 70, 93, 17],
      pin: [76, 78.5],
      zh: [
        '记录轨迹',
        '先勾记录，再运行一段时间。轨迹长度控制每条路径保留的历史。'
      ],
      en: [
        'Record trails',
        'Enable recording before the run. Trail length controls how much history is retained.'
      ]
    },
    {
      box: [42, 90.2, 56, 4.4],
      pin: [67, 92.4],
      zh: ['生成', '要线条就生成轨迹，要摆放模型就先指定实例对象。'],
      en: [
        'Generate',
        'Create trails for curves or select a source object for instances.'
      ]
    }
  ],
  rsPhysarum: [
    {
      box: [3, 2, 92, 17],
      pin: [66, 10.5],
      zh: [
        '预设',
        '先选预设再微调。切换预设会改变一组参数，部分预设还会改变范围比例。'
      ],
      en: [
        'Presets',
        'Choose a preset before tuning. It replaces several settings and can change the domain proportions.'
      ]
    },
    {
      box: [3, 20, 92, 9],
      pin: [27, 24.5],
      zh: ['范围维度', '平面纹样用矩形。想看上下穿插的轨迹，改用三维盒。'],
      en: [
        'Dimension',
        'Use a rectangle for planar patterns or a 3D box for paths that cross at different heights.'
      ]
    },
    {
      box: [3, 30, 92, 27],
      pin: [64, 43.5],
      zh: [
        '吸引与发射',
        '吸引点引导走向，发射源控制从哪里出发。要取二维等值线时清除发射源。'
      ],
      en: [
        'Attractors and sources',
        'Attractors steer trails. Sources specify origins. Clear sources for 2D contours.'
      ]
    },
    {
      box: [3, 58, 92, 27],
      pin: [35, 71.5],
      zh: [
        '感知与转向',
        '粒子沿途沉积信号。改传感器距离和转向角度，比较网络的分叉。'
      ],
      en: [
        'Sensing and turns',
        'Particles deposit a signal. Compare branching as sensor distance and turning angle change.'
      ]
    },
    {
      box: [2, 83, 94, 8.9],
      pin: [25, 89.4],
      zh: [
        '启动与生成',
        '等轨迹有足够长度再生成。二维无发射源时还可以提取等值线。'
      ],
      en: [
        'Run and extract',
        'Let trails grow before generating. A 2D run without sources can also yield contours.'
      ]
    }
  ],
  rsDifferentialGrowth: [
    {
      box: [2, 2, 96, 15],
      pin: [38, 9.5],
      zh: [
        '从哪条线开始',
        '自动初始线适合先试效果。要沿指定构图生长时，选边界内的初始曲线。'
      ],
      en: [
        'Starting curve',
        'Use an automatic seed for a first test or select a curve inside the boundary to control composition.'
      ]
    },
    {
      box: [2, 17, 96, 14],
      pin: [80, 24],
      zh: [
        '图案与速度',
        '从标准回折和快速预览开始。计算速度和线条生长速度可以分别调节。'
      ],
      en: [
        'Pattern and speed',
        'Start with standard folds and a quick preview. Compute speed and growth rate are separate controls.'
      ]
    },
    {
      box: [2, 31, 96, 28],
      pin: [40, 45],
      zh: [
        '间距与弯曲',
        '先用较大间距观察主轮廓，再减小间距增加褶皱。刚度影响转弯的松紧。'
      ],
      en: [
        'Spacing and bends',
        'Try broad spacing to see the silhouette, then reduce it for more folds. Stiffness affects curvature.'
      ]
    },
    {
      box: [2, 59, 96, 14],
      pin: [76, 66],
      zh: [
        '随机种子与输出',
        '比较单个参数时固定种子。看重折点位置时选模拟折线。'
      ],
      en: [
        'Seed and output',
        'Keep the seed fixed during comparisons. Choose polyline output to retain simulated vertices.'
      ]
    },
    {
      box: [2, 73, 96, 24],
      pin: [26, 85],
      zh: [
        '生成曲线',
        '检查下方的步数、节点数和长度。在褶皱达到需要的密度时生成。'
      ],
      en: [
        'Generate curves',
        'Check step count, nodes and length. Generate when the folds reach the desired density.'
      ]
    }
  ]
}
