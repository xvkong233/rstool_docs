import type { Region } from './studioRegions'
export const meshTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsDisplacementToMesh: [
    { key: 'rsDisplacementToMesh', zh: '基础参数', en: 'Basic' },
    { key: 'rsDisplacementToMeshAdvanced', zh: '高级参数', en: 'Advanced' }
  ]
}
export const meshRegions: Record<string, Region[]> = {
  rsMeshFrame: [
    {
      box: [4, 9, 41, 80],
      pin: [18, 29],
      zh: [
        '从分格开始',
        '左边是一张有 24 个四边面的网格，每个面决定一个框的位置。'
      ],
      en: [
        'Start with the grid',
        'Each of the 24 quads on the left defines one frame.'
      ]
    },
    {
      box: [54, 10, 27, 60],
      pin: [64, 33],
      zh: [
        '向内收边',
        '每个面按 0.68 的比例缩小，原边和新边之间的部分组成框。'
      ],
      en: [
        'Inset each face',
        'Each face scales to 0.68. The strip between the two outlines forms the frame.'
      ]
    },
    {
      box: [74, 45, 22, 46],
      pin: [86, 67],
      zh: ['检查开口', '中心留空。想让框更窄，把比例往 1 调。'],
      en: [
        'Check the openings',
        'The centers are empty. Move the scale closer to 1 for slimmer frames.'
      ]
    }
  ],
  rsMeshWindow: [
    {
      box: [4, 9, 41, 80],
      pin: [26, 45],
      zh: ['原始网格', '每个面单独开窗。要沿整个外轮廓收边，改用整个网格。'],
      en: [
        'Original mesh',
        'Each face gets a window. Choose the whole mesh to inset just the outer perimeter.'
      ]
    },
    {
      box: [54, 12, 30, 54],
      pin: [66, 31],
      zh: ['保留中间', '只生成缩小后的面，和网格框架的开口正好互补。'],
      en: [
        'Keep the center',
        'The inset faces fit the openings made by Mesh Frame with the same settings.'
      ]
    },
    {
      box: [74, 43, 21, 47],
      pin: [86, 68],
      zh: ['留缝', '比例越小，窗片越小，相邻窗片之间的缝越宽。'],
      en: [
        'Adjust the gap',
        'Smaller scale values make smaller panes and leave wider gaps.'
      ]
    }
  ],
  rsSimpleSculptor: [
    {
      box: [2, 2, 95, 12],
      pin: [75, 8],
      zh: ['笔刷模式', '隆起和下降沿法线推拉顶点，整平用来削平局部高点。'],
      en: [
        'Brush mode',
        'Raise or lower vertices along their normals, or flatten a local high spot.'
      ]
    },
    {
      box: [2, 15, 95, 14],
      pin: [58, 21],
      zh: ['半径变化', '固定适合等宽笔画。改用由小到大，可让笔画逐渐变宽。'],
      en: [
        'Radius variation',
        'Use a fixed radius for even strokes or grow the radius along the stroke.'
      ]
    },
    {
      box: [2, 29, 95, 10],
      pin: [79, 34],
      zh: [
        '笔触力度',
        '先用较小的位移和强度轻刷几次。硬度决定中心效果向外延伸多远。'
      ],
      en: [
        'Brush response',
        'Build up the shape with small displacements and low strength. Hardness affects how far the central effect extends.'
      ]
    },
    {
      box: [2, 39, 95, 12],
      pin: [52, 46],
      zh: [
        '衰减曲线',
        '曲线左端代表笔刷中心，右端代表边缘。平缓下降能让凸起更自然。'
      ],
      en: [
        'Falloff',
        'Read from the center of the brush on the left to its rim on the right. A gradual falloff gives a softer mound.'
      ]
    },
    {
      box: [2, 52, 95, 8],
      pin: [86, 56],
      zh: ['灰度贴图', '载入黑白图案，让笔刷在同一次落笔中产生深浅变化。'],
      en: ['Grayscale mask', 'Load a pattern to vary the effect within a dab.']
    },
    {
      box: [2, 60, 95, 11],
      pin: [51, 65],
      zh: [
        '边界和细分',
        '要和周边网格接缝就固定边界。笔画后细分能增加局部细节，也会增加面数。'
      ],
      en: [
        'Boundary and detail',
        'Fix the border at seams. Subdivision adds detail and increases the face count after a stroke.'
      ]
    },
    {
      box: [2, 71, 95, 9],
      pin: [78, 75],
      zh: ['镜像', '选轴并指定镜像平面的位置，让另一侧跟着笔刷变化。'],
      en: [
        'Mirror',
        'Choose an axis and position the mirror plane to sculpt both sides together.'
      ]
    },
    {
      box: [2, 84, 95, 9],
      pin: [65, 91],
      zh: ['结束雕刻', '撤销退回上一笔，完成会替换原网格，取消放弃本次雕刻。'],
      en: [
        'Finish',
        'Undo rolls back one stroke. Finish replaces the mesh and Cancel discards the session.'
      ]
    }
  ],
  rsFlipClosedMeshOutward: [
    {
      box: [6, 13, 36, 74],
      pin: [24, 25],
      zh: ['法线朝内', '箭头示意封闭壳体的法线。先用 Rhino 的 Dir 检查方向。'],
      en: [
        'Inward normals',
        'Arrows represent the normals on a closed shell. Check directions with Rhino’s Dir command.'
      ]
    },
    {
      box: [53, 20, 23, 60],
      pin: [61, 52],
      zh: [
        '逐个判断',
        '同一对象里的多个独立闭合部分会分开判断，已朝外的部分保持方向。'
      ],
      en: [
        'Separate shells',
        'Each closed component is tested separately. Outward components keep their orientation.'
      ]
    },
    {
      box: [74, 13, 20, 74],
      pin: [84, 72],
      zh: ['法线朝外', '翻转内向部分后再合回去。开放的网格不参与。'],
      en: [
        'Outward normals',
        'Inward shells are flipped before reassembly. Open meshes are skipped.'
      ]
    }
  ],
  rsJoinMeshesByMaterials: [
    {
      box: [8, 15, 32, 33],
      pin: [17, 27],
      zh: [
        '两个同材质网格',
        '橙色代表同一种材质。默认还要在同一图层上才会合并。'
      ],
      en: [
        'Two matching meshes',
        'Orange denotes a shared material. By default the layer must also match.'
      ]
    },
    {
      box: [59, 12, 33, 37],
      pin: [76, 24],
      zh: [
        '合并为一个对象',
        '两块即使隔开，也能成为同一个网格对象。虚线表示对象范围。'
      ],
      en: [
        'One mesh object',
        'The two pieces can stay physically separate. The dashed outline represents one selectable object.'
      ]
    },
    {
      box: [66, 53, 19, 33],
      pin: [80, 72],
      zh: ['不同材质单独保留', '蓝色网格没有同组对象，仍能单独选中。'],
      en: [
        'Separate material',
        'The blue mesh has no match and remains independently selectable.'
      ]
    }
  ],
  rsUnifyQuadMesh: [
    {
      box: [7, 19, 35, 58],
      pin: [20, 27],
      zh: [
        '面序不连续',
        '数字示意面在列表中的顺序，箭头示意每个面的局部方向。'
      ],
      en: [
        'Mixed ordering',
        'Numbers illustrate face order and arrows represent local directions.'
      ]
    },
    {
      box: [58, 19, 37, 58],
      pin: [72, 29],
      zh: [
        '沿相邻面整理',
        '相连的四边面按局部方向重新排列，便于后续按行处理。'
      ],
      en: [
        'Follow adjacent quads',
        'Connected quads are reordered along local directions for row-based processing.'
      ]
    },
    {
      box: [59, 49, 35, 30],
      pin: [86, 73],
      zh: ['轮廓保持不变', '示意编号只说明排列规律，实际起点取决于网格拓扑。'],
      en: [
        'Same outline',
        'The numbers illustrate the pattern. The actual starting face depends on topology.'
      ]
    }
  ],
  rsDualMesh: [
    {
      box: [4, 9, 41, 78],
      pin: [22, 34],
      zh: [
        '看原来的交点',
        '观察几条边汇聚的位置，每个顶点附近会形成一个新面。'
      ],
      en: [
        'Find a vertex',
        'Look where edges meet. A new face forms around each original vertex.'
      ]
    },
    {
      box: [54, 12, 31, 61],
      pin: [68, 35],
      zh: ['连接面心', '围绕原顶点，按顺序连接相邻面的中心。'],
      en: [
        'Join face centers',
        'Adjacent face centers connect in order around each original vertex.'
      ]
    },
    {
      box: [73, 45, 22, 46],
      pin: [84, 73],
      zh: ['处理外缘', '开放边缘没有一整圈邻面，边中点和角点会补齐边界。'],
      en: [
        'Complete the border',
        'Boundary midpoints and corners complete the missing ring of neighbors at open edges.'
      ]
    }
  ],
  rsTriRemesh: [
    {
      box: [4, 8, 42, 79],
      pin: [26, 42],
      zh: ['原始分格', '原网格的面大小、长宽比会影响局部细节。'],
      en: [
        'Original grid',
        'Notice the sizes and proportions of the original faces.'
      ]
    },
    {
      box: [53, 9, 27, 65],
      pin: [64, 36],
      zh: [
        '目标边长',
        '这里用 0.65 个模型单位。值越小，生成的三角形通常越多。'
      ],
      en: [
        'Target length',
        'This example uses 0.65 model units. Smaller targets usually generate more triangles.'
      ]
    },
    {
      box: [76, 34, 20, 58],
      pin: [86, 63],
      zh: ['检查三角形', '本例迭代 6 次。放大边缘和转折处看是否仍贴合原形。'],
      en: [
        'Inspect triangles',
        'After six iterations, inspect the silhouette and bends for deviations.'
      ]
    }
  ],
  rsReduceMeshByCurvature: [
    {
      box: [3, 2, 94, 22],
      pin: [66, 12],
      zh: [
        '调整精度',
        '向右保留更多细节。55 是精度档位，不能据此推算剩余面数。'
      ],
      en: [
        'Detail slider',
        'Move right for more detail. A value of 55 does not predict a face count.'
      ]
    },
    {
      box: [3, 27, 94, 9],
      pin: [77, 32],
      zh: ['选预设', '先试均衡。轮廓变得太直就换保守，远景模型可试强力。'],
      en: [
        'Choose a preset',
        'Start with Balanced. Try Conservative for silhouettes or Strong for distant objects.'
      ]
    },
    {
      box: [3, 36, 94, 9],
      pin: [47, 40],
      zh: [
        '控制疏密',
        '最小边长控制弯曲处能有多密，最大边长限制平面区域的跨度。'
      ],
      en: [
        'Edge lengths',
        'Minimum length sets the fine scale on bends. Maximum length limits spans in flatter areas.'
      ]
    },
    {
      box: [3, 45, 94, 12],
      pin: [84, 51],
      zh: [
        '曲率和迭代',
        '减小曲率角可让较小的转折也得到细分。增加迭代会延长计算。'
      ],
      en: [
        'Curvature and passes',
        'Lower the angle to pick up gentler turns. More passes take longer.'
      ]
    },
    {
      box: [3, 57, 94, 17],
      pin: [53, 65],
      zh: [
        '保护边缘',
        '接缝处优先保护裸边。想让边界减面又保留拐点，可关闭裸边保护并保留角点。'
      ],
      en: [
        'Protect edges',
        'Lock naked edges at seams. To simplify the border while keeping corners, release the border and protect corners.'
      ]
    },
    {
      box: [52, 88, 46, 5.4],
      pin: [64, 90.7],
      zh: [
        '确认生成',
        '查看预览面数，再生成新网格。上方的隐藏原始网格决定是否保留原件可见。'
      ],
      en: [
        'Confirm',
        'Check the preview count and create the new mesh. The hide option controls visibility of the original.'
      ]
    }
  ],
  rsHairSystem: [
    {
      box: [2, 7, 55, 5],
      pin: [47, 10],
      zh: ['从预设起步', '地毯短绒适合铺地，柔软长毛更容易看出弯曲方向。'],
      en: [
        'Start with a preset',
        'Try short carpet fibers for flooring or soft long hair to see the direction of bends.'
      ]
    },
    {
      box: [2, 12, 55, 16],
      pin: [23, 20],
      zh: [
        '尺寸和密度',
        '间距减半时，同一面积内的毛发数量可能接近四倍。先看稀疏预览。'
      ],
      en: [
        'Size and density',
        'Halving the spacing can roughly quadruple the strand count over the same area. Start sparse.'
      ]
    },
    {
      box: [2, 28, 55, 15],
      pin: [46, 35],
      zh: [
        '调整毛流',
        '用随机长度和倾角打散整齐的毛尖，重力让长毛向世界负 Z 方向下垂。'
      ],
      en: [
        'Shape strands',
        'Vary length and tilt for uneven tips. Gravity pulls toward negative world Z.'
      ]
    },
    {
      box: [2, 43, 55, 9],
      pin: [26, 47],
      zh: ['网格精度', '长度分段影响弯曲是否顺滑，截面边数影响毛发是否圆润。'],
      en: [
        'Resolution',
        'Length segments smooth the bend. Cross-section sides round the strand.'
      ]
    },
    {
      box: [2, 52, 55, 11],
      pin: [49, 57],
      zh: [
        '预览和上限',
        '预览比例只控制预览。保持随机种子不变，方便对照两次调参。'
      ],
      en: [
        'Preview and cap',
        'The preview fraction affects the preview only. Keep the seed unchanged for comparisons.'
      ]
    },
    {
      box: [2, 62, 55, 6],
      pin: [25, 65],
      zh: [
        '输出类型',
        '中心线适合继续编辑，近景渲染需要看见粗细时选可渲染毛发。'
      ],
      en: [
        'Output type',
        'Use centerlines for editing or renderable strands when thickness matters.'
      ]
    },
    {
      box: [57, 77, 40, 21],
      pin: [69, 89],
      zh: ['生成', '先检查毛发朝向，再生成完整数量。原始表面保留。'],
      en: [
        'Generate',
        'Check the strand direction before creating the full set. The original surface stays in place.'
      ]
    }
  ],
  rsDiamondMesh: [
    {
      box: [4, 8, 41, 81],
      pin: [23, 44],
      zh: ['原始四边网格', '先看纵横两组边的走向，再和右图比较。'],
      en: [
        'Original grid',
        'Follow the two edge directions before comparing with the result.'
      ]
    },
    {
      box: [54, 12, 27, 63],
      pin: [67, 37],
      zh: [
        '连接边中点',
        '把各边中点作为新的连接位置，在原分格上形成斜向纹理。'
      ],
      en: [
        'Join edge midpoints',
        'Edge midpoints become connection points for a diagonal pattern.'
      ]
    },
    {
      box: [76, 36, 20, 55],
      pin: [87, 69],
      zh: [
        '检查边角',
        '边缘会出现补面。曲面起伏和原面比例决定菱形的实际形状。'
      ],
      en: [
        'Inspect corners',
        'Extra faces close gaps near the edges. Local curvature and face proportions affect the diamonds.'
      ]
    }
  ],
  rsSubdivideMesh: [
    {
      box: [4, 11, 40, 75],
      pin: [24, 29],
      zh: ['低面数盒子', '先用少量面确定体量，留意盒子原来的直角。'],
      en: ['Coarse box', 'Start with a simple mass and note its sharp corners.']
    },
    {
      box: [56, 12, 27, 60],
      pin: [66, 34],
      zh: ['细分两次', '新增的面让边角逐渐变圆，盒子的轮廓也随之收缩。'],
      en: [
        'Two passes',
        'New faces round the edges and pull in the silhouette.'
      ]
    },
    {
      box: [76, 41, 20, 50],
      pin: [87, 66],
      zh: [
        '开放边界',
        '图中盒子没有裸边。处理开放网格时可以固定边缘，避免接缝退缩。'
      ],
      en: [
        'Open borders',
        'This box has no naked edges. On an open mesh, fix the border to prevent gaps at seams.'
      ]
    }
  ],
  rsRandomOffsetMesh: [
    {
      box: [2, 2, 75, 11],
      pin: [24, 8],
      zh: ['选取网格', '按钮会把操作交回 Rhino，选完网格按回车返回预览。'],
      en: [
        'Pick meshes',
        'Return to Rhino, select meshes and press Enter for a preview.'
      ]
    },
    {
      box: [2, 13, 77, 18],
      pin: [63, 22],
      zh: [
        '随机范围',
        '给每个面分配一个区间内的厚度。最小值和最大值相同时厚度一致。'
      ],
      en: [
        'Thickness range',
        'Each face gets a value within the range. Equal limits give uniform thickness.'
      ]
    },
    {
      box: [2, 31, 78, 10],
      pin: [29, 36],
      zh: ['偏移方向', '正负方向看面法线，居中时向两侧各分配一半。'],
      en: [
        'Direction',
        'Positive and negative follow the face normals. Centered splits the offset equally.'
      ]
    },
    {
      box: [2, 41, 74, 16],
      pin: [56, 50],
      zh: [
        '侧壁与硬边',
        '生成实体会封侧壁。UnweldMesh 拆开共用顶点，让折角更分明。'
      ],
      en: [
        'Sides and hard edges',
        'Solid mode adds side walls. UnweldMesh separates shared vertices for sharp shading.'
      ]
    },
    {
      box: [3, 65, 48, 13],
      pin: [18, 73],
      zh: ['生成', '预览确认后生成一组新对象，原网格留在原处。'],
      en: [
        'Generate',
        'Create grouped output after checking the preview. The original stays in place.'
      ]
    }
  ],
  rsDisplacementToMesh: [
    {
      box: [4, 6, 91, 16],
      pin: [68, 16],
      zh: [
        '读取高度图',
        '自动从对象的置换或凹凸贴图读取。找不到时改为手动选择灰度图片。'
      ],
      en: [
        'Height source',
        'Detect the displacement or bump map automatically, or browse to a grayscale file.'
      ]
    },
    {
      box: [4, 21, 91, 5],
      pin: [39, 24],
      zh: ['映射通道', '贴图错位时，先对照 Rhino 对象属性里的贴图通道。'],
      en: [
        'Mapping channel',
        'If the pattern is misplaced, match the channel in the Rhino object properties.'
      ]
    },
    {
      box: [4, 28, 91, 8],
      pin: [81, 33],
      zh: ['预设', '用快速看方向，确定纹理大小和起伏后再提高质量。'],
      en: [
        'Preset',
        'Check orientation in Quick mode before increasing quality.'
      ]
    },
    {
      box: [4, 36, 91, 16],
      pin: [51, 43],
      zh: [
        '黑白高度',
        '黑色和白色分别对应两个高度，灰色在两者之间。凹凸颠倒时勾选反向。'
      ],
      en: [
        'Black and white levels',
        'Gray interpolates between two heights. Reverse the map if ridges look like grooves.'
      ]
    },
    {
      box: [4, 54, 91, 18],
      pin: [78, 63],
      zh: [
        '生成选项',
        '薄片需要厚度时再勾选均匀加厚。保留自交检查便于发现折叠。'
      ],
      en: [
        'Output settings',
        'Enable thickening for thin sheets. Keep intersection checks on to spot folds.'
      ]
    },
    {
      box: [49, 89, 48, 5],
      pin: [62, 91.5],
      zh: [
        '生成最终网格',
        '检查预览的细节和面数后再生成，确认原物体是否需要隐藏。'
      ],
      en: [
        'Build the final mesh',
        'Review detail and face count and decide whether to hide the original.'
      ]
    }
  ],
  rsDisplacementToMeshAdvanced: [
    {
      box: [4, 7, 91, 13],
      pin: [71, 14],
      zh: [
        '贴图自适应',
        '开启后优先加密纹理变化明显的地方。关闭后按统一间距采样。'
      ],
      en: [
        'Adaptive sampling',
        'Focus detail on changes in the map, or turn this off for uniform sampling.'
      ]
    },
    {
      box: [4, 20, 91, 7],
      pin: [41, 23],
      zh: ['灵敏度', '调高后，较细微的灰度变化也会触发细化。'],
      en: ['Sensitivity', 'Higher values pick up smaller changes in gray.']
    },
    {
      box: [4, 27, 91, 9],
      pin: [77, 31],
      zh: ['焊接与平滑', '先检查接缝，再逐步增加平滑次数，避免抹掉细纹。'],
      en: [
        'Weld and smooth',
        'Inspect seams first. Add smoothing gradually to preserve fine ridges.'
      ]
    },
    {
      box: [4, 36, 91, 10],
      pin: [44, 41],
      zh: [
        '资源上限',
        '限制面数和内存。触及上限时先增大采样间距或减少细化次数。'
      ],
      en: [
        'Resource limits',
        'Cap faces and memory. Increase spacing or reduce refinement if a limit is reached.'
      ]
    }
  ],
  rsMeshRelax: [
    {
      box: [3, 3, 93, 16],
      pin: [61, 12],
      zh: ['输入网格', '这里列出顶点数和固定边界点数。边界点会留在原地。'],
      en: [
        'Input mesh',
        'Check the vertex count and number of pinned border vertices. Pinned points stay put.'
      ]
    },
    {
      box: [3, 23, 93, 10],
      pin: [63, 27],
      zh: [
        '目标边长',
        '按原网格边长的中位数乘以比例来确定，控制边的拉伸趋势。'
      ],
      en: [
        'Target length',
        'The multiplier acts on the median edge length of the original mesh.'
      ]
    },
    {
      box: [3, 33, 93, 9],
      pin: [32, 38],
      zh: [
        '弹力与平滑',
        '弹力推动边长趋近目标，平滑让顶点靠近周围邻点的平均位置。'
      ],
      en: [
        'Spring and smoothing',
        'Springs drive edges toward the target. Smoothing moves vertices toward their neighbors’ average.'
      ]
    },
    {
      box: [3, 42, 93, 11],
      pin: [79, 47],
      zh: [
        '阻尼与步数',
        '阻尼数值越大，保留的运动越多。每帧步数越多，预览变化越快。'
      ],
      en: [
        'Damping and steps',
        'Higher damping values retain more motion. More steps advance the preview faster.'
      ]
    },
    {
      box: [11, 52, 43, 46],
      pin: [22, 75],
      zh: [
        '启动和重置',
        '启动后可暂停检查。重置会把顶点放回原位，方便重新调参。'
      ],
      en: [
        'Run and reset',
        'Pause to inspect the shape. Reset returns vertices to their starting positions.'
      ]
    },
    {
      box: [55, 52, 43, 46],
      pin: [67, 75],
      zh: ['确认生成', '生成新网格并隐藏原件。只想试参数时直接关闭。'],
      en: [
        'Confirm',
        'Create a new mesh and hide the source. Close to discard the trial.'
      ]
    }
  ]
}
