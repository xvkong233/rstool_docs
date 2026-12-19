import type { Region } from './studioRegions'
export const facadeTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsTileMeshBlend: [
    { key: 'rsTileMeshBlend', zh: '输入与输出', en: 'Inputs and output' },
    { key: 'rsTileMeshBlendAB', zh: '曲线渐变', en: 'Curve blend' }
  ],
  rsTileMeshBlendByColor: [
    {
      key: 'rsTileMeshBlendByColor',
      zh: '输入与输出',
      en: 'Inputs and output'
    },
    { key: 'rsTileMeshBlendByColorAB', zh: '颜色过渡', en: 'Vertex colors' }
  ],
  rsTileMeshBlendByBitmap: [
    {
      key: 'rsTileMeshBlendByBitmap',
      zh: '输入与输出',
      en: 'Inputs and output'
    },
    {
      key: 'rsTileMeshBlendByBitmapAB',
      zh: '贴图灰度过渡',
      en: 'Texture blend'
    }
  ],
  rsTileQuadNurbsBlend: [
    { key: 'rsTileQuadNurbsBlend', zh: '输入与输出', en: 'Inputs and output' },
    { key: 'rsTileQuadNurbsBlendAB', zh: '混合参数', en: 'Blend settings' }
  ]
}
export const facadeRegions: Record<string, Region[]> = {
  rsTesselateNurbs: [
    {
      box: [5, 8, 88, 12],
      pin: [33, 14],
      zh: ['选取基础面', '先选要分格的曲面。确认后检查状态栏是否提示可预览。'],
      en: [
        'Pick a base',
        'Select the surface to divide and check the preview message.'
      ]
    },
    {
      box: [5, 19, 88, 9],
      pin: [70, 23],
      zh: [
        '划分方式',
        '从矩形开始，再试菱形、错缝砖或六边形。换模式后检查边缘的收口。'
      ],
      en: [
        'Pattern',
        'Start with quads, then try diamonds, running bond or hexagons. Inspect the edge cells.'
      ]
    },
    {
      box: [6, 28, 87, 16],
      pin: [49, 36],
      zh: [
        '两个方向的密度',
        '先只增加 U，看哪一排变密。再调 V，直到格子比例合适。'
      ],
      en: [
        'Grid density',
        'Increase U alone to identify its direction, then adjust V for the desired proportions.'
      ]
    },
    {
      box: [6, 44, 87, 24],
      pin: [34, 51],
      zh: [
        '交换方向和隐藏',
        '交换 UV 对调两个方向。预览成功后才能勾选隐藏基础面。'
      ],
      en: [
        'Swap and hide',
        'Swap U/V exchanges the grid directions. A valid preview enables hiding the base.'
      ]
    },
    {
      box: [4, 69, 93, 19],
      pin: [49, 83.4],
      zh: [
        '预览与应用',
        '下方会提示缺少的输入。预览失败时先调整分格，再重试预览。'
      ],
      en: [
        'Preview and apply',
        'Read missing inputs below. Adjust the divisions and retry if preview fails.'
      ]
    }
  ],
  rsConvertToMeshPanel: [
    {
      box: [4, 18, 41, 66],
      pin: [20, 34],
      zh: [
        '原来的嵌板',
        '每个面单独读取外圈，图中输入是菱形分格和外围的三角形。'
      ],
      en: [
        'Original panels',
        'Each face contributes its outer loop. This example has diamonds and boundary triangles.'
      ]
    },
    {
      box: [54, 17, 30, 51],
      pin: [68, 36],
      zh: [
        '按角点连线',
        '沿外圈依次连接端点。三角形和四边形直接生成单个网格面。'
      ],
      en: [
        'Connect corners',
        'Outer endpoints connect in order. Three or four corners form a single mesh face.'
      ]
    },
    {
      box: [72, 51, 22, 34],
      pin: [82, 70],
      zh: [
        '检查结果',
        '网格之间仍有独立边界，色块用来区分单元。可以继续用于网格铺装。'
      ],
      en: [
        'Check the result',
        'The meshes have separate boundaries. Colors distinguish panels ready for tiling.'
      ]
    }
  ],
  rsTileMeshBlend: [
    {
      box: [6, 4, 87, 10],
      pin: [68, 10],
      zh: ['表皮库', '初次使用可以先载入预设，观察参考边框和单元如何对齐。'],
      en: [
        'Facade library',
        'Load a preset to see how the reference outline and units line up.'
      ]
    },
    {
      box: [5, 14, 88, 12],
      pin: [39, 18],
      zh: [
        '目标网格',
        '每个面提供一个铺装位置。先用小网格测试，方便检查朝向。'
      ],
      en: [
        'Target mesh',
        'Each face provides a placement. Try a small mesh to check orientation.'
      ]
    },
    {
      box: [5, 26, 88, 13],
      pin: [63, 32],
      zh: [
        '参照多边形',
        '用闭合三角形或四边形折线框住原型。方向不对时切换铺装方向。'
      ],
      en: [
        'Reference polygon',
        'Outline the prototype with a closed triangle or quad polyline. Adjust the orientation as needed.'
      ]
    },
    {
      box: [5, 39, 88, 13],
      pin: [31, 45],
      zh: [
        '单元 A 和 B',
        '两次点同一个对象就重复铺装。选两个不同对象才会出现混合参数。'
      ],
      en: [
        'Units A and B',
        'Pick one object twice for repetition. Two distinct objects reveal blending controls.'
      ]
    },
    {
      box: [4, 59, 93, 23],
      pin: [60, 71],
      zh: [
        '输出选项',
        '组合网格和同序号面合并二选一。局部方向打乱时试统一网格 UV。'
      ],
      en: [
        'Output options',
        'Choose joining or merging by face index. Try unifying UV directions if cells appear rotated.'
      ]
    },
    {
      box: [3, 72, 93, 17.6],
      pin: [44, 86.1],
      zh: ['保留编辑能力', '保留可编辑表皮选项，应用后可在属性里继续调参。'],
      en: [
        'Keep the recipe',
        'Keep editable output enabled to change the result later in Properties.'
      ]
    }
  ],
  rsTileMeshBlendAB: [
    {
      box: [5, 26, 84, 7],
      pin: [52, 30],
      zh: [
        '采样位置',
        '面中心让每格用一个混合比例，流动后 A 顶点允许同一格内逐点变化。'
      ],
      en: [
        'Sample position',
        'Face center uses one weight per cell. Flowed A vertices can vary within a cell.'
      ]
    },
    {
      box: [5, 32, 84, 6],
      pin: [33, 34],
      zh: ['干扰曲线', '选择一条或多条曲线。每处到最近曲线的距离控制过渡。'],
      en: [
        'Attractors',
        'Pick one or more curves. Distance to the nearest one drives the transition.'
      ]
    },
    {
      box: [6, 37, 78, 17],
      pin: [69, 44],
      zh: [
        '过渡曲线',
        '横向表示归一化距离，纵向表示混合量。拖动中段让变化集中到一侧。'
      ],
      en: [
        'Remap graph',
        'Horizontal position is normalized distance and vertical position is blend weight. Bend the middle to shift the transition.'
      ]
    },
    {
      box: [5, 54, 84, 16],
      pin: [40, 61],
      zh: [
        '编辑映射',
        '加点后可以精确输入坐标，也可以重置，或从文档导入映射曲线。'
      ],
      en: [
        'Edit the mapping',
        'Add points and enter coordinates, reset the graph or import a document curve.'
      ]
    },
    {
      box: [3, 79, 94, 20],
      pin: [62, 89],
      zh: [
        '应用前核对',
        '确认方向、组合方式和可编辑选项，再把预览写到模型里。'
      ],
      en: [
        'Final check',
        'Review orientation, grouping and editable output before applying.'
      ]
    }
  ],
  rsTileMeshBlendByColor: [
    {
      box: [5, 5, 88, 16],
      pin: [48, 12],
      zh: ['目标网格', '渐变取自这里的顶点色，没上色的顶点按白色处理。'],
      en: [
        'Target mesh',
        'Vertex colors on the target drive the blend. Missing colors default to white.'
      ]
    },
    {
      box: [5, 21, 88, 14],
      pin: [33, 27],
      zh: ['参照和方向', '框住原型的闭合折线决定单元如何贴到每个网格面上。'],
      en: [
        'Reference and direction',
        'The closed polyline around the prototype determines its placement on each face.'
      ]
    },
    {
      box: [5, 35, 88, 16],
      pin: [54, 44],
      zh: [
        '选两个单元',
        '选不同的 A、B 才能看到颜色过渡。两者用同一套顶点和面结构。'
      ],
      en: [
        'Choose two units',
        'Select different units for color blending. Match their vertex and face structure.'
      ]
    },
    {
      box: [3, 54, 94, 20],
      pin: [31, 63],
      zh: ['整理结果', '组合全部网格，或合并同序号的面，便于分别赋材质。'],
      en: [
        'Organize',
        'Join all meshes or merge matching face indices for separate materials.'
      ]
    },
    {
      box: [3, 74, 94, 24],
      pin: [58, 79],
      zh: ['后续绘色', '默认保留 rsMeshFacade。要继续画顶点色，保留这个勾选。'],
      en: [
        'Paint later',
        'Keep rsMeshFacade enabled to continue editing the color mesh later.'
      ]
    }
  ],
  rsTileMeshBlendByColorAB: [
    {
      box: [6, 39, 87, 10],
      pin: [62, 45],
      zh: ['启动绘制', '需要直接画分布时，在这里启动网格颜色绘制。'],
      en: [
        'Start painting',
        'Open the mesh color brush here to paint a distribution.'
      ]
    },
    {
      box: [6, 49, 87, 5],
      pin: [36, 51],
      zh: [
        '采样方式',
        '想让一个单元内颜色有变化，按流动后顶点采样。整格一致用面中心。'
      ],
      en: [
        'Sampling',
        'Sample flowed vertices for variation inside a cell or use its center for a uniform weight.'
      ]
    },
    {
      box: [6, 54, 87, 14],
      pin: [69, 60],
      zh: ['反转颜色', '白色靠近 A，黑色靠近 B。勾选后可直接交换对应关系。'],
      en: [
        'Invert colors',
        'White favors A and black favors B. Invert to swap them.'
      ]
    },
    {
      box: [4, 69, 91, 29],
      pin: [54, 83],
      zh: ['输出设置', '核对统一 UV 和可编辑表皮选项，点应用生成。'],
      en: ['Output', 'Check UV alignment and editable output before applying.']
    }
  ],
  rsTileMeshBlendByBitmap: [
    {
      box: [6, 5, 88, 16],
      pin: [51, 11],
      zh: ['铺装位置', '选承载单元的网格。提供图案的参考物体稍后再选。'],
      en: [
        'Placement',
        'Pick the mesh to tile. The object providing the texture comes later.'
      ]
    },
    {
      box: [5, 21, 89, 14],
      pin: [29, 27],
      zh: ['参照与方向', '用闭合折线界定单元原来的范围，再按铺装方向旋转。'],
      en: [
        'Frame and orientation',
        'Use a closed outline around the original unit and adjust its rotation.'
      ]
    },
    {
      box: [5, 35, 88, 16],
      pin: [54, 43],
      zh: [
        '不同原型',
        '选两个能对应的不同单元。两次选同一件时不会出现灰度过渡。'
      ],
      en: [
        'Different prototypes',
        'Choose two distinct compatible units. Reusing one skips the grayscale controls.'
      ]
    },
    {
      box: [3, 54, 94, 20],
      pin: [31, 64],
      zh: ['网格整理', '按后续赋材质或整体导出的需要选择合并方式。'],
      en: [
        'Organize meshes',
        'Choose merging by face index for materials or joining for a single output.'
      ]
    },
    {
      box: [3, 74, 94, 16.1],
      pin: [53, 86.1],
      zh: ['检查预览', '下方列出还缺哪些输入。补全后可重试预览并应用。'],
      en: [
        'Check the preview',
        'Review missing inputs below, supply them and retry before applying.'
      ]
    }
  ],
  rsTileMeshBlendByBitmapAB: [
    {
      box: [3, 33, 93, 12],
      pin: [53, 39],
      zh: ['参考物体', '选带颜色贴图的网格或多重曲面。先检查它的纹理位置。'],
      en: [
        'Texture source',
        'Choose a textured mesh or Brep and check where its texture lands.'
      ]
    },
    {
      box: [3, 44, 93, 6],
      pin: [31, 47],
      zh: [
        '采样位置',
        '面中心适合一格一种变化量，流动后的顶点适合较细的纹理。'
      ],
      en: [
        'Sample location',
        'Use face centers for one value per cell or flowed vertices for finer patterns.'
      ]
    },
    {
      box: [3, 49, 93, 8],
      pin: [72, 53],
      zh: [
        '反转灰度',
        '默认白色像 A，黑色像 B。想交换凸起和凹下的分布，可反转。'
      ],
      en: [
        'Reverse gray',
        'White favors A and black favors B. Invert to reverse the relief pattern.'
      ]
    },
    {
      box: [2, 57, 95, 25],
      pin: [25, 70],
      zh: ['组合方式', '这里生成普通几何。先核对方向，再选择是否合为整体。'],
      en: [
        'Combine',
        'This tool outputs ordinary geometry. Check alignment before joining pieces.'
      ]
    }
  ],
  rsMeshColorPaint: [
    {
      box: [2, 2, 95, 15],
      pin: [46, 10],
      zh: [
        '黑白切换',
        '看当前笔刷的颜色。按 Ctrl 切换黑白，画反了可以按 Ctrl + Z。'
      ],
      en: [
        'Toggle color',
        'Check the active color. Press Ctrl to swap black and white and Ctrl + Z to undo a stroke.'
      ]
    },
    {
      box: [3, 17, 94, 22],
      pin: [76, 26],
      zh: [
        '半径、硬度、强度',
        '半径管范围，硬度管边缘，强度管每次变深或变浅多少。'
      ],
      en: [
        'Brush controls',
        'Radius sets reach. Hardness sets edge falloff. Strength controls the amount per dab.'
      ]
    },
    {
      box: [3, 39, 94, 19],
      pin: [38, 48],
      zh: [
        '后处理平滑',
        '应用前柔化黑白交界。要保留清晰的色带就减少次数或关闭平滑。'
      ],
      en: [
        'Post-smoothing',
        'Soften the transition on application. Reduce passes or switch off for crisp bands.'
      ]
    },
    {
      box: [3, 59, 94, 27],
      pin: [65, 72],
      zh: [
        '完成或取消',
        '撤回上一笔可局部重来。完成保存顶点色，取消放弃这轮修改。'
      ],
      en: [
        'Finish or cancel',
        'Undo a stroke to retry. Finish saves vertex colors and Cancel discards this session.'
      ]
    }
  ],
  rsTileQuadNurbsBlend: [
    {
      box: [6, 5, 86, 11],
      pin: [61, 11],
      zh: ['表皮库', '载入一个预设，先观察原型、基面和嵌板三者的位置。'],
      en: [
        'Facade library',
        'Load a preset and compare the prototype, base and destination panels.'
      ]
    },
    {
      box: [6, 15, 86, 13],
      pin: [35, 21],
      zh: ['嵌板和流动基面', '嵌板是目标，流动基面是绘制原型时所用的参照面。'],
      en: [
        'Panels and base',
        'Panels are the destinations. The base surface is the reference for the original unit.'
      ]
    },
    {
      box: [6, 28, 86, 13],
      pin: [51, 36],
      zh: ['选择原型', '重复点选 A 做单一铺装。换一个 B 后会展开过渡设置。'],
      en: [
        'Prototypes',
        'Pick A twice to repeat it. A distinct B reveals blend controls.'
      ]
    },
    {
      box: [6, 41, 86, 24],
      pin: [33, 51],
      zh: [
        '调整方向',
        '旋转控制朝向，镜像用来左右或上下翻转，反转 Z 改变凸出的一侧。'
      ],
      en: [
        'Orientation',
        'Rotate placement, mirror across U or V, or reverse Z to flip the relief.'
      ]
    },
    {
      box: [3, 69, 94, 29],
      pin: [63, 77],
      zh: [
        '生成参数表皮',
        '需要改参数时保留勾选。只想输出普通单元时取消勾选。'
      ],
      en: [
        'Parametric output',
        'Keep editing enabled for later revisions. Clear it for ordinary units.'
      ]
    }
  ],
  rsTileQuadNurbsBlendAB: [
    {
      box: [6, 32, 84, 6],
      pin: [59, 35],
      zh: [
        '采样位置',
        '按嵌板中心采样让每格使用一个比例。按流动后的 A 采样则保留局部变化。'
      ],
      en: [
        'Sample position',
        'Panel centers yield one weight per cell. Samples on flowed A capture local changes.'
      ]
    },
    {
      box: [6, 37, 84, 6],
      pin: [33, 39],
      zh: ['干扰曲线', '选参考曲线来控制过渡起点和方向，先用直线查看效果。'],
      en: [
        'Attractor curves',
        'Choose curves to drive the transition. Start with a straight line.'
      ]
    },
    {
      box: [7, 43, 78, 17],
      pin: [65, 50],
      zh: [
        '过渡映射',
        '拖动曲线控制点改变过渡节奏。用平缓曲线做柔和变化，陡峭区间会更快接近另一个单元。'
      ],
      en: [
        'Mapping',
        'Drag control points for a gentle blend or a steeper transition toward the other unit.'
      ]
    },
    {
      box: [6, 60, 84, 12],
      pin: [38, 66],
      zh: [
        '重置或导入',
        '加点、删点和重置都在这里，也能拾取文档中的曲线作映射。'
      ],
      en: [
        'Reset or import',
        'Add or remove points, reset the graph or use a curve from the document.'
      ]
    },
    {
      box: [4, 84, 93, 15],
      pin: [60, 89],
      zh: ['应用', '核对是否保留参数，以便后续用 rsNurbsFacade 编辑。'],
      en: [
        'Apply',
        'Keep the parametric option to edit later with rsNurbsFacade.'
      ]
    }
  ],
  rsNurbsFacade: [
    {
      box: [2, 1, 95, 7],
      pin: [66, 5],
      zh: [
        '单元方式',
        '查看当前嵌板和局部替换数量。需要渐变时切换到 A/B 混合。'
      ],
      en: [
        'Unit mode',
        'Review panel and override counts. Switch to A/B for a blend.'
      ]
    },
    {
      box: [2, 7, 95, 14],
      pin: [32, 14],
      zh: [
        '编辑和替换',
        '换单元、流动基面或干扰曲线。重选基础嵌板前先记下局部替换的位置。'
      ],
      en: [
        'Edit and replace',
        'Swap units, base or attractors. Note local overrides before replacing panels.'
      ]
    },
    {
      box: [2, 21, 95, 17],
      pin: [67, 29],
      zh: [
        '方向和采样',
        '采样控制每格的混合情况。检查铺装方向、镜像和反转 Z。'
      ],
      en: [
        'Orientation and sampling',
        'Control blending within each cell and check direction, mirror and reverse Z.'
      ]
    },
    {
      box: [2, 38, 95, 28],
      pin: [39, 49],
      zh: ['过渡曲线', '拖动控制点微调过渡，也可在下方输入 X、Y 数值。'],
      en: [
        'Transition graph',
        'Drag points to reshape the blend or enter coordinates below.'
      ]
    },
    {
      box: [2, 66, 95, 8],
      pin: [71, 71],
      zh: [
        '局部替换',
        '只让少数位置用另一种单元。用局部恢复把它们重新纳入全局渐变。'
      ],
      en: [
        'Local overrides',
        'Change selected cells and use local reset to return them to the global blend.'
      ]
    },
    {
      box: [2, 73, 95, 11],
      pin: [30, 76],
      zh: [
        '提取和更新',
        '提取后在 Rhino 修改几何，再从编辑后的输入更新。最后点应用保存。'
      ],
      en: [
        'Extract and update',
        'Extract inputs, edit in Rhino and update from the edited inputs. Apply to save.'
      ]
    },
    {
      box: [57, 91.3, 41, 4],
      pin: [68, 93.3],
      zh: [
        '应用修改',
        '等待最新预览完成。若提示要清除失配的局部替换，先核对再应用。'
      ],
      en: [
        'Apply changes',
        'Wait for the latest preview. Check warnings about unmatched overrides before applying.'
      ]
    }
  ],
  rsNurbsFacadeExplode: [
    {
      box: [5, 14, 39, 72],
      pin: [22, 29],
      zh: [
        '一件参数表皮',
        '左边整片作为一个对象选择，统一管理单元和渐变设置。'
      ],
      en: [
        'One parametric object',
        'The entire facade is selected and edited together.'
      ]
    },
    {
      box: [56, 14, 39, 72],
      pin: [71, 49],
      zh: [
        '独立普通单元',
        '右边只选中了其中一块。每块仍是完整构件，可以单独修改。'
      ],
      en: [
        'Individual units',
        'A single complete unit is selected on the right. Each piece can be edited separately.'
      ]
    },
    {
      box: [56, 59, 39, 27],
      pin: [87, 72],
      zh: [
        '参数源已移除',
        '分解后不能再用原参数面板改整片。要同时保留参数，请用 Bake。'
      ],
      en: [
        'Source removed',
        'The original panel no longer drives the pieces. Use Bake to keep an editable source.'
      ]
    }
  ]
}
