import type { Region } from './studioRegions'
export const curveTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsFitArcChain: [
    { key: 'rsFitArcChain', zh: '指定段数', en: 'Segment count' },
    {
      key: 'rsFitArcChainPrecision',
      zh: '偏差与半径精度',
      en: 'Deviation and radius precision'
    }
  ],
  rsExtractIsoCrvByNum: [
    { key: 'rsExtractIsoCrvByNum', zh: '按等分数', en: 'Divisions' },
    { key: 'rsExtractIsoCrvByNumDistance', zh: '按指定距离', en: 'Distance' }
  ],
  rsPerforation: [
    { key: 'rsPerforation', zh: '阵列与孔径', en: 'Grid and sizes' },
    { key: 'rsPerforationImage', zh: '图片灰度', en: 'Image grayscale' },
    { key: 'rsPerforationOutput', zh: '范围与输出', en: 'Range and output' }
  ],
  rsImageToCurve: [
    { key: 'rsImageToCurve', zh: '整图线稿', en: 'Lineart' },
    { key: 'rsImageToCurveRegions', zh: '区域轮廓', en: 'Selected regions' },
    { key: 'rsImageToCurveLearned', zh: '学习型边缘', en: 'TEED' },
    { key: 'rsImageToCurveMask', zh: '灰度填充', en: 'Threshold mask' }
  ]
}
export const curveRegions: Record<string, Region[]> = {
  rsFitArcChain: [
    {
      box: [2, 3, 92, 10],
      pin: [76, 8],
      zh: ['输入', '核对曲线数量、总长和模型单位，避免把米和毫米混用。'],
      en: [
        'Input',
        'Check the count, total length and model units before entering dimensions.'
      ]
    },
    {
      box: [2, 14, 92, 14],
      pin: [70, 21],
      zh: [
        '按段数拟合',
        '这里的 6 段指每条曲线各分 6 段。先少分几段，看看转弯位置贴不贴。'
      ],
      en: [
        'Segments per curve',
        'Six means six segments for each input. Start with a low count and inspect the bends.'
      ]
    },
    {
      box: [3, 27, 91, 17],
      pin: [57, 35.5],
      zh: [
        '段长与偏差',
        '换模式后对应的输入框才会亮起。限段长时，最短和最长要一起设。'
      ],
      en: [
        'Other constraints',
        'Change the mode to enable the matching fields. Set both length limits in range mode.'
      ]
    },
    {
      box: [2, 44, 92, 15],
      pin: [72, 51.5],
      zh: ['半径与标注', '先用不限精度试拟合。需要半径标注时勾选下方选项。'],
      en: [
        'Radii and dimensions',
        'Try unrestricted radii first. Enable dimensions below to label the arcs.'
      ]
    },
    {
      box: [2, 59, 92, 33],
      pin: [81, 75.5],
      zh: [
        '看偏差',
        '更新预览后看这里的统计。视口里白点是相切接缝，红线指出最大偏差。'
      ],
      en: [
        'Deviation report',
        'Update the preview for statistics. White dots mark tangent joints and a red line marks the largest deviation.'
      ]
    },
    {
      box: [1, 86.6, 77, 6],
      pin: [58, 89.6],
      zh: ['先预览再生成', '参数改过后重新点更新预览，检查结果再生成。'],
      en: [
        'Preview and create',
        'Update the preview after any change. Create the curves once the result looks right.'
      ]
    }
  ],
  rsFitArcChainPrecision: [
    {
      box: [2, 14, 92, 8],
      pin: [72, 18],
      zh: ['指定最大偏差', '对外轮廓贴合度有要求时选这个模式。'],
      en: [
        'Maximum deviation',
        'Use this mode when the fit to the outline matters most.'
      ]
    },
    {
      box: [2, 36, 93, 8],
      pin: [68, 40],
      zh: [
        '目标最大偏差',
        '按模型单位填允许偏离原线的距离。看下方结果是否满足目标。'
      ],
      en: [
        'Target distance',
        'Enter an allowed distance in model units. Check the report against the target.'
      ]
    },
    {
      box: [2, 44, 94, 6],
      pin: [56, 47],
      zh: ['半径精度', '示例限制到两位小数。这个设置会改变实际半径。'],
      en: [
        'Radius precision',
        'This example constrains radii to two decimal places. It affects the geometry.'
      ]
    },
    {
      box: [2, 49, 94, 5],
      pin: [75, 51.5],
      zh: [
        '固定开放曲线端点',
        '对接原图时勾选。两端位置和精度冲突时，首尾圆弧的半径限制可能放宽。'
      ],
      en: [
        'Fix open endpoints',
        'Keep endpoints aligned. The first and last radii may relax if constraints conflict.'
      ]
    },
    {
      box: [2, 54, 94, 6],
      pin: [45, 57],
      zh: ['标注圆弧半径', '生成曲线时一并给各段圆弧标半径。'],
      en: [
        'Dimension arc radii',
        'Create a radius dimension for each arc when writing the curves.'
      ]
    },
    {
      box: [2, 76, 92, 17],
      pin: [81, 84.5],
      zh: ['检查报告', '找不到解时，先放宽半径精度或允许偏差再预览。'],
      en: [
        'Review the fit',
        'If there is no solution, relax radius precision or the deviation limit and preview again.'
      ]
    }
  ],
  rsCurveSlope: [
    {
      box: [2, 2, 92, 11],
      pin: [78.36, 7.5],
      zh: [
        '高度依据',
        '起终点高程已定可自动读取，只有平面线时选坡度或总高差。'
      ],
      en: [
        'Height source',
        'Use existing elevations when available. For a flat curve enter a slope or rise.'
      ]
    },
    {
      box: [2, 13, 94, 13],
      pin: [55, 19.5],
      zh: ['坡度和高差', '示例输入 5 表示 5%。负数让曲线沿行进方向下降。'],
      en: [
        'Slope and rise',
        'Enter 5 for 5%. A negative value descends along the curve.'
      ]
    },
    {
      box: [2, 26, 95, 7],
      pin: [65, 29.5],
      zh: [
        '生成方式',
        '精度优先适合控制坡度。保留控制点方便后续编辑，要留意偏差。'
      ],
      en: [
        'Method',
        'Prioritise accuracy for slope control. Preserving control points makes later edits easier but can introduce error.'
      ]
    },
    {
      box: [2, 33, 92, 10],
      pin: [78.36, 38],
      zh: [
        '反向与保留',
        '看视口里的 S 和 E。先勾选保留原曲线，再试不同起坡方向。'
      ],
      en: [
        'Direction and original',
        'Check S and E in the viewport. Keep a copy when trying different starting ends.'
      ]
    },
    {
      box: [2, 52, 95, 21],
      pin: [80, 69],
      zh: [
        '结果明细',
        '平面长约 21.74 米，5% 的坡度让终点升高约 1.087 米。第二行显示偏差。'
      ],
      en: [
        'Results',
        'A 5% slope over about 21.74 m in plan raises the end by about 1.087 m. The next line shows deviations.'
      ]
    },
    {
      box: [51, 83.9, 47, 7.2],
      pin: [63, 87.5],
      zh: ['应用', '等预览更新、应用按钮可用后写入模型。'],
      en: [
        'Apply',
        'Wait for the preview to finish and Apply to become available.'
      ]
    }
  ],
  rsExtractIsoCrvByNum: [
    {
      box: [2, 3, 92, 13],
      pin: [78.36, 9.5],
      zh: ['选择曲面', '选一张或多张曲面，回到窗口查看预览。'],
      en: [
        'Pick surfaces',
        'Select one or more surfaces and return to the panel.'
      ]
    },
    {
      box: [2, 21, 92, 11],
      pin: [78.36, 26.5],
      zh: ['模式', '要把各张面分成相同的份数，选择按等分数。'],
      en: [
        'Mode',
        'Use divisions for the same number of intervals on each surface.'
      ]
    },
    {
      box: [2, 29, 92, 15],
      pin: [78.36, 36.5],
      zh: [
        'U 和 V 等分数',
        '两个方向分别设置。3 等分会尝试从两端到内部共取 4 个位置。'
      ],
      en: [
        'U and V divisions',
        'Set each direction separately. Three divisions sample four positions including both ends.'
      ]
    },
    {
      box: [2, 55, 92, 8],
      pin: [78.36, 59],
      zh: ['交换 U/V', '分格方向对调时勾选，观察黄色预览。'],
      en: ['Swap U/V', 'Swap directions and check the yellow preview.']
    },
    {
      box: [43, 76, 55, 22],
      pin: [88.65, 87],
      zh: ['确认', '预览和需要的范围吻合后点 OK，输入曲面保留。'],
      en: [
        'Confirm',
        'Click OK after checking the extent. The input surfaces stay in place.'
      ]
    }
  ],
  rsExtractIsoCrvByNumDistance: [
    {
      box: [2, 20, 92, 12],
      pin: [78.36, 26],
      zh: ['按指定距离', '不同大小的曲面想要相近的格宽时用这个模式。'],
      en: [
        'Distance mode',
        'Use this to aim for a similar spacing across surfaces of different sizes.'
      ]
    },
    {
      box: [2, 41, 92, 14],
      pin: [78.36, 48],
      zh: [
        'U 和 V 距离',
        '按模型单位填写。只想提一个方向时，把另一个方向填 0。'
      ],
      en: [
        'U and V distances',
        'Use model units. Set one direction to zero to omit it.'
      ]
    },
    {
      box: [2, 55, 92, 9],
      pin: [78.36, 59.5],
      zh: ['方向', '如果提取方向相反，勾选交换 U/V 再看预览。'],
      en: [
        'Direction',
        'If the lines run the wrong way, swap U/V and check again.'
      ]
    },
    {
      box: [2, 64, 92, 17],
      pin: [78.36, 72.5],
      zh: [
        '预览状态',
        '间距用来估算等分数。曲面弯曲或有修剪时，实际间距和线段数可能不同。'
      ],
      en: [
        'Preview status',
        'Spacing estimates the division count. Curvature and trims affect final spacing and segments.'
      ]
    }
  ],
  rsPerforation: [
    {
      box: [2, 1, 92, 11],
      pin: [78.36, 6.5],
      zh: [
        '边界',
        '可换闭合平面线或平面面片。隐藏原始面只影响预览，关闭窗口会恢复。'
      ],
      en: [
        'Boundary',
        'Pick a closed planar curve or planar face. Hiding the source lasts only during preview.'
      ]
    },
    {
      box: [2, 12, 92, 9],
      pin: [78.36, 16.5],
      zh: ['布点方式', '先填行列数试密度。已知孔中心距时改用按间距。'],
      en: [
        'Distribution',
        'Try row and column counts first. Use spacing for known centre distances.'
      ]
    },
    {
      box: [3, 21, 90, 8],
      pin: [61, 25],
      zh: ['排列与角度', '错行让相邻行错开半个列距。阵列角度旋转整个点阵。'],
      en: [
        'Layout and angle',
        'Stagger offsets alternate rows by half a column. Grid angle rotates the pattern.'
      ]
    },
    {
      box: [2, 30, 92, 13],
      pin: [78.36, 36.5],
      zh: [
        '图案与尺寸',
        '圆形填半径，多边形填外接圆半径。图案角度只旋转单个图案。'
      ],
      en: [
        'Pattern and dimensions',
        'Use a circle radius or polygon circumradius. Shape angle rotates individual motifs.'
      ]
    },
    {
      box: [2, 43, 92, 18],
      pin: [78.36, 52],
      zh: [
        '防重叠',
        '先设孔间净距，再看允许最大半径。边缘留白另外控制孔到边界的距离。'
      ],
      en: [
        'Clearances',
        'Set the gap between holes and check the radius limit. Edge clearance is independent.'
      ]
    },
    {
      box: [2, 62, 92, 9],
      pin: [78.36, 66.5],
      zh: ['干扰', '均匀大小适合规则孔阵。要用图片控制孔径，切换到图片灰度。'],
      en: [
        'Size field',
        'Use uniform sizes for a regular grid. Switch to image grayscale for a picture.'
      ]
    },
    {
      box: [1, 91, 96, 4],
      pin: [28, 93],
      zh: ['生成', '先重新计算。按钮可用后，点生成并关闭写入曲线。'],
      en: [
        'Create',
        'Recompute and wait for Create and close to become available.'
      ]
    }
  ],
  rsPerforationImage: [
    {
      box: [2, 9, 92, 7],
      pin: [77, 12.5],
      zh: ['大小控制', '选图片灰度。黑色对应小孔，白色对应大孔。'],
      en: [
        'Size control',
        'Select image grayscale. Black gives smaller holes and white gives larger ones.'
      ]
    },
    {
      box: [2, 16, 92, 7],
      pin: [69, 19.5],
      zh: ['选择和定位', '先选图片，再一键适配边界或手动指定图片范围。'],
      en: [
        'Position the image',
        'Choose an image and fit it to the boundary or set the image extent manually.'
      ]
    },
    {
      box: [2, 23, 92, 9],
      pin: [86, 27.5],
      zh: ['定位框', '需要调整时选中定位框，用 Rhino 的移动、旋转或缩放修改。'],
      en: [
        'Image frame',
        'Select the frame and move, rotate or scale it in Rhino.'
      ]
    },
    {
      box: [2, 32, 92, 9],
      pin: [74, 36.5],
      zh: [
        '图片底图',
        '透明度只影响参考底图。图案朝向不对时试水平或垂直翻转。'
      ],
      en: [
        'Background',
        'Opacity affects the backdrop alone. Flip the image if its orientation is wrong.'
      ]
    },
    {
      box: [2, 41, 92, 12],
      pin: [82, 49],
      zh: ['明暗层次', '试试按面积表现灰度。亮暗关系反了，勾选反转大小变化。'],
      en: [
        'Tone mapping',
        'Try mapping tone to hole area. Invert sizes to reverse light and dark.'
      ]
    },
    {
      box: [2, 53, 92, 8],
      pin: [73, 57],
      zh: ['范围筛选', '想去掉特别小的孔，在这里开启半径筛选。'],
      en: [
        'Radius filter',
        'Enable radius filtering to remove very small holes.'
      ]
    }
  ],
  rsPerforationOutput: [
    {
      box: [2, 31, 92, 9],
      pin: [81, 33],
      zh: [
        '半径筛选',
        '保留范围用防重叠处理后的实际半径。多边形按外接圆计算。'
      ],
      en: [
        'Radius filter',
        'The range uses actual radii after spacing limits. For polygons it uses circumradii.'
      ]
    },
    {
      box: [2, 40, 92, 12],
      pin: [85, 50],
      zh: [
        '渐变删除',
        '范围外逐渐减少孔数。过渡宽度决定渐隐距离，换种子可以试另一种分布。'
      ],
      en: [
        'Fade',
        'Reduce the number of holes outside the range. Set the transition width and change the seed for a different distribution.'
      ]
    },
    {
      box: [2, 52, 92, 10],
      pin: [80, 57],
      zh: [
        '预览',
        '勾选实心多边形预览可看整体明暗。圆在预览中近似为十二边形。'
      ],
      en: [
        'Preview',
        'Use filled polygons to judge contrast. Circles appear as twelve-sided polygons in the preview.'
      ]
    },
    {
      box: [2, 62, 91, 6],
      pin: [88, 65],
      zh: ['中心点和填充', '需要实际点对象或实心填充时，在输出区分别勾选。'],
      en: [
        'Points and hatches',
        'Enable centre points or solid hatches here to create actual objects.'
      ]
    },
    {
      box: [2, 68, 92, 7],
      pin: [74, 69],
      zh: [
        '暂存草稿',
        '想稍后继续，先暂存草稿。在同一会话重新打开本文档的命令时可恢复。'
      ],
      en: [
        'Session draft',
        'Save a draft to resume in this document during the same session.'
      ]
    },
    {
      box: [1, 91, 96, 4],
      pin: [28, 93],
      zh: ['生成并关闭', '确认输出选项和预览统计后再生成。'],
      en: [
        'Create and close',
        'Review output options and preview statistics before creating the objects.'
      ]
    }
  ],
  rsImageToCurve: [
    {
      box: [1, 1, 48, 6],
      pin: [40.84, 4],
      zh: ['选择图片', '选图后去 Rhino 视口看黄色曲线，面板里调参数。'],
      en: [
        'Choose image',
        'After choosing a file, look for yellow curves in the Rhino viewport.'
      ]
    },
    {
      box: [2, 7, 92, 10],
      pin: [83, 12],
      zh: [
        '追踪和宽度',
        '整图线稿适合先看整体效果。目标宽度决定放进模型的尺寸。'
      ],
      en: [
        'Mode and width',
        'Try lineart for the full image. Target width controls the size in the model.'
      ]
    },
    {
      box: [2, 17, 92, 10],
      pin: [83, 22],
      zh: ['阈值', '提高阈值，弱线减少。若主要轮廓消失，往回调。'],
      en: [
        'Threshold',
        'Raise it to remove weak edges. Reduce it again if important lines disappear.'
      ]
    },
    {
      box: [2, 27, 92, 8],
      pin: [83, 31],
      zh: ['优化', '适当简化线条。细节被抹掉时降低优化值。'],
      en: [
        'Optimisation',
        'Simplify the curves. Reduce optimisation if fine detail disappears.'
      ]
    },
    {
      box: [2, 35, 92, 10],
      pin: [83, 40],
      zh: [
        '最短线与补断线',
        '先去掉短碎线，再逐步补小断口，避免把相邻线条连在一起。'
      ],
      en: [
        'Length and gaps',
        'Filter short fragments first. Bridge small gaps gradually to avoid joining nearby edges.'
      ]
    },
    {
      box: [1, 44, 72, 9],
      pin: [60.76, 48.5],
      zh: [
        '精度和导出',
        '提高精度后再检查细节。导出线稿 PNG 可单独保存原始预测图。'
      ],
      en: [
        'Resolution and export',
        'Raise resolution to review detail. Export a separate PNG of the raw prediction.'
      ]
    },
    {
      box: [2, 81, 92, 16],
      pin: [83, 89],
      zh: ['生成', '点生成后，在 Rhino 里指定插入点。'],
      en: ['Generate', 'Click Generate and pick the insertion point in Rhino.']
    }
  ],
  rsImageToCurveRegions: [
    {
      box: [2, 7, 92, 9],
      pin: [83, 11.5],
      zh: ['区域轮廓', '只取局部物件时，切换到区域轮廓（点选）。'],
      en: ['Selected regions', 'Use this mode to isolate one object.']
    },
    {
      box: [2, 17, 92, 9],
      pin: [83, 21.5],
      zh: [
        '颜色容忍度',
        '选区吃进了背景时降低灵敏度数值，局部缺失时再尝试提高。'
      ],
      en: [
        'Colour tolerance',
        'Reduce tolerance if the background leaks in. Raise it if parts are missing.'
      ]
    },
    {
      box: [2, 26, 92, 21],
      pin: [83, 36.5],
      zh: ['杂点和纹理', '纹理丰富时先压掉表面花纹，检查外轮廓是否连续。'],
      en: [
        'Speckles and texture',
        'Suppress surface texture and check the continuity of the silhouette.'
      ]
    },
    {
      box: [2, 47, 92, 13],
      pin: [83, 51],
      zh: [
        '框选、保留、排除',
        '框住目标并留一点背景。绿点保留分离的部分，红点排除背景。'
      ],
      en: [
        'Box, keep, exclude',
        'Leave a small margin in the box. Green keeps disconnected parts, red excludes unwanted areas.'
      ]
    },
    {
      box: [2, 64, 92, 11],
      pin: [83, 69.5],
      zh: ['包含边缘', '目标碰到图片边缘时，试着切换这个选项并检查外框。'],
      en: [
        'Include border',
        'Toggle this if the target touches the image edge and inspect the outline.'
      ]
    }
  ],
  rsImageToCurveLearned: [
    {
      box: [2, 7, 92, 9],
      pin: [83, 11.5],
      zh: [
        'TEED',
        '适合提取建筑照片里的结构边缘。与整图线稿分别预览同一张图。'
      ],
      en: [
        'TEED',
        'Try this for structural edges in photographs. Compare the same photo in Lineart.'
      ]
    },
    {
      box: [2, 17, 92, 10],
      pin: [83, 22],
      zh: ['置信度阈值', '默认 65%。想多留细线时降低数值，杂线过多时调高。'],
      en: [
        'Confidence',
        'Starts at 65%. Lower it for finer lines or increase it to reduce clutter.'
      ]
    },
    {
      box: [2, 34, 92, 9],
      pin: [83, 38.5],
      zh: ['断线和直线', '先用小范围补断线。整理建筑直线适合立面或室内照片。'],
      en: [
        'Gaps and lines',
        'Start with a small gap limit. Straight-line regularisation helps on façades and interiors.'
      ]
    },
    {
      box: [2, 43, 72, 10],
      pin: [61.76, 48],
      zh: [
        '线稿 PNG',
        '这里可保存原始预测线稿。调节曲线阈值不会修改这张 PNG。'
      ],
      en: [
        'Lineart PNG',
        'Export the original predicted linework. The curve threshold leaves that PNG unchanged.'
      ]
    },
    {
      box: [2, 81, 92, 17],
      pin: [83, 89.5],
      zh: ['写入模型', '满意后点生成，选择插入点，检查对应图层。'],
      en: [
        'Insert curves',
        'Click Generate, choose an insertion point and check the output layer.'
      ]
    }
  ],
  rsImageToCurveMask: [
    {
      box: [2, 7, 92, 10],
      pin: [83, 12],
      zh: ['灰度填充', '黑白标识或剪影先试这个模式。'],
      en: [
        'Threshold mask',
        'Start here for a black-and-white logo or silhouette.'
      ]
    },
    {
      box: [2, 17, 92, 10],
      pin: [83, 22],
      zh: ['亮度上限', '拖动阈值观察哪些灰度被算作前景。'],
      en: [
        'Brightness cutoff',
        'Adjust the threshold to decide which tones count as foreground.'
      ]
    },
    {
      box: [2, 27, 92, 9],
      pin: [83, 31.5],
      zh: ['杂点过滤', '增大后会减少小斑点，注意字母内孔有没有丢失。'],
      en: [
        'Speckles',
        'Remove isolated flecks, then check small spaces inside letters.'
      ]
    },
    {
      box: [2, 36, 92, 13],
      pin: [83, 42.5],
      zh: ['平滑和优化', '需要保留尖角时，先降低平滑角点的数值。'],
      en: [
        'Corners and optimisation',
        'Lower corner smoothing to preserve sharp corners.'
      ]
    },
    {
      box: [2, 49, 65, 12],
      pin: [55.95, 55],
      zh: ['反色', '白色图案配深色背景时试试反色。'],
      en: ['Invert', 'Try inversion for light artwork on a dark background.']
    },
    {
      box: [2, 62, 65, 13],
      pin: [55.95, 68.5],
      zh: ['包含边缘', '比较开关前后的图像外框。'],
      en: [
        'Include border',
        'Compare the outside edge with the option on and off.'
      ]
    }
  ],
  rsFilletNonPlanar: [
    {
      box: [12, 34, 31, 45],
      pin: [22, 56.5],
      zh: ['第一条曲线', '点靠近待连接一端的地方，别点到远端。'],
      en: ['First curve', 'Pick close to the end that needs the transition.']
    },
    {
      box: [68, 31, 25, 44],
      pin: [84, 53],
      zh: ['第二条曲线', '在另一条开放曲线上也点靠近接头的一端。'],
      en: ['Second curve', 'On the other open curve, pick near the same joint.']
    },
    {
      box: [43, 71, 27, 13],
      pin: [57, 77.5],
      zh: ['空间过渡', '红色段为新增过渡线。旋转视图，检查两端的切向衔接。'],
      en: [
        'Transition',
        'The new transition is red. Orbit the view to check tangency at both ends.'
      ]
    }
  ],
  rsDivideCrvByRoundedCount: [
    {
      box: [5, 8, 90, 26],
      pin: [78, 21],
      zh: ['曲线长度', '示例是 10 米的开放曲线，参考间距为 1.5 米。'],
      en: [
        'Length',
        'The open curve is 10 m long and the requested spacing is 1.5 m.'
      ]
    },
    {
      box: [28, 40, 44, 17],
      pin: [69, 48.5],
      zh: ['取整求段数', '10 除以 1.5 约等于 6.67，取最近的整数得到 7 段。'],
      en: [
        'Round the count',
        '10 divided by 1.5 is about 6.67, rounded to 7 intervals.'
      ]
    },
    {
      box: [5, 62, 90, 18],
      pin: [63, 69],
      zh: ['等分点', '7 段有 8 个点，包含首尾。原曲线仍是一条。'],
      en: [
        'Division points',
        'Seven intervals give eight points including both ends. The curve stays in one piece.'
      ]
    },
    {
      box: [5, 77, 20, 17],
      pin: [24, 85],
      zh: ['实际间距', '整条曲线均分后，每段长约 1.43 米。'],
      en: [
        'Actual spacing',
        'Dividing the whole length evenly gives about 1.43 m per interval.'
      ]
    }
  ],
  rsRandomPtsOnCrv: [
    {
      box: [15, 42, 22, 48],
      pin: [21, 66],
      zh: ['曲线起伏', '点沿原曲线落下，曲线本身保持不变。'],
      en: ['Path', 'Points lie on the original curve, which remains unchanged.']
    },
    {
      box: [39, 45, 29, 21],
      pin: [55, 55.5],
      zh: ['分布', '尽量均匀会让点分散一些，间距仍有变化。'],
      en: [
        'Distribution',
        'Even random spreads the points out while preserving variation.'
      ]
    },
    {
      box: [71, 13, 21, 46],
      pin: [86, 36],
      zh: ['密集处', '用接近点公差过滤彼此太近的点，最后数量可能变少。'],
      en: [
        'Dense areas',
        'Filtering close neighbours may reduce the final count.'
      ]
    }
  ],
  rsRandomTrimCurve: [
    {
      box: [20, 57, 58, 39],
      pin: [55, 76.5],
      zh: [
        '原始线排',
        '先确认一排线的方向一致。单端裁剪按每条线自己的方向判断。'
      ],
      en: [
        'Original row',
        'Check curve directions before trimming a single end.'
      ]
    },
    {
      box: [13, 24, 11, 31],
      pin: [18, 39.5],
      zh: ['对比方向', '沿箭头比较下排和上排。原线需要事先复制才能同时看到。'],
      en: [
        'Comparison',
        'Follow the arrow from bottom to top. Duplicate the originals first to compare them.'
      ]
    },
    {
      box: [25, 7, 55, 39],
      pin: [60, 26.5],
      zh: ['裁剪后', '每条线单独取随机长度。两端模式下，起点和终点分别取值。'],
      en: [
        'Trimmed row',
        'Each curve gets its own random trim. Both ends are sampled independently.'
      ]
    }
  ],
  rsSplitCrvAtIntersection: [
    {
      box: [4, 9, 39, 81],
      pin: [12, 49.5],
      zh: [
        '相交的两条线',
        '把横线和竖线一起选入。只选一条不会在另一条线上找交点。'
      ],
      en: [
        'Input pair',
        'Include both curves. An unselected crossing is ignored.'
      ]
    },
    {
      box: [18, 37, 11, 28],
      pin: [24, 51],
      zh: ['真实交点', '从侧视图确认两条线在同一高度相交。'],
      en: [
        'Intersection',
        'Check from the side that the curves meet at the same height.'
      ]
    },
    {
      box: [56, 9, 40, 81],
      pin: [85, 49.5],
      zh: [
        '结果分段',
        '示意图把四段稍微移开方便辨认。实际分割后端点仍在交点上。'
      ],
      en: [
        'Result',
        'The four pieces are separated here for clarity. Their actual endpoints coincide.'
      ]
    }
  ],
  rsRepairOpenCurves: [
    {
      box: [14, 5, 19, 28],
      pin: [31, 19],
      zh: ['端点间隙', '这里把 0.3 毫米的缝放大，便于观察。'],
      en: ['Gap', 'The 0.3 mm gap is exaggerated for clarity.']
    },
    {
      box: [12, 35, 22, 28],
      pin: [32, 49],
      zh: [
        '修复阈值',
        '设为 0.5 毫米可以覆盖这道缝。先检查附近有没有更近的其他端点。'
      ],
      en: [
        'Threshold',
        'A 0.5 mm threshold covers this gap. Check for closer neighbours first.'
      ]
    },
    {
      box: [59, 20, 36, 61],
      pin: [84, 50.5],
      zh: ['闭合结果', '小缝接上后再检查轮廓。超过阈值的缺口仍可能敞开。'],
      en: [
        'Closed result',
        'Check the repaired outline. Gaps above the threshold may remain open.'
      ]
    }
  ],
  rsFindCurveGaps: [
    {
      box: [1, 8, 71, 9],
      pin: [64, 12.5],
      zh: ['命令行', '在这里改容差，或用 NextSolution 切换备选方案。'],
      en: [
        'Command line',
        'Adjust tolerance here or use NextSolution to cycle through candidates.'
      ]
    },
    {
      box: [4, 22, 40, 12],
      pin: [40, 28],
      zh: ['视口提示', '查看线头数量、处理方式和距离。图中的容差是示例值。'],
      en: [
        'Viewport prompt',
        'Read the count, method and distance. The tolerance shown is an example.'
      ]
    },
    {
      box: [45, 78, 11, 15],
      pin: [46, 85.5],
      zh: [
        '悬停线头',
        '指向端点查看修剪或延伸方案。确认后单击，误操作用 UndoLast。'
      ],
      en: [
        'Hover an end',
        'Hover to see a trim or extension. Click to apply and use UndoLast to revert.'
      ]
    }
  ],
  rsCleanUpOverlappingCurves: [
    {
      box: [4, 20, 37, 59],
      pin: [11, 49.5],
      zh: ['原始线段', '为便于看清，示意图把两条共线的线段上下错开。'],
      en: [
        'Input segments',
        'The two collinear segments are offset vertically for clarity.'
      ]
    },
    {
      box: [17, 27, 13, 51],
      pin: [25, 52.5],
      zh: ['重复范围', '虚线间的部分被两条线重复覆盖。单点相交不属于重叠。'],
      en: [
        'Shared interval',
        'Both segments cover the interval between the dashed lines. A single crossing is different.'
      ]
    },
    {
      box: [57, 33, 38, 34],
      pin: [85, 50],
      zh: [
        '预览配色',
        '橙色粗线标出待删除对象，蓝色细线标出拟生成的合并线。按 Enter 后才执行。'
      ],
      en: [
        'Preview colours',
        'Thick orange indicates removals. Thin blue indicates proposed replacements. Press Enter to apply.'
      ]
    }
  ],
  rsUnrollCrv: [
    {
      box: [9, 57, 12, 28],
      pin: [12, 71],
      zh: ['共同起点', '新直线从原曲线起点出发。'],
      en: ['Shared start', 'The new line starts at the original curve’s start.']
    },
    {
      box: [22, 22, 52, 46],
      pin: [51, 45],
      zh: ['原始曲线', '取整条曲线的弧长。黑色曲线会保留。'],
      en: [
        'Source',
        'The command measures the entire arc length and keeps the black curve.'
      ]
    },
    {
      box: [65, 28, 27, 30],
      pin: [85, 43],
      zh: ['等长直线', '红线沿世界 X 轴正方向延伸，终点通常与原曲线终点不同。'],
      en: [
        'Equal-length line',
        'The red line extends along positive world X and usually ends at a different point.'
      ]
    }
  ]
}
