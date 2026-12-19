import type { Region } from './studioRegions'
export const surfaceTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsSectionSweep: [
    { key: 'rsSectionSweep', zh: '对齐曲面', en: 'Align to surface' },
    { key: 'rsSectionSweepTop', zh: 'Top 走向', en: 'Roadlike Top' }
  ]
}
export const surfaceRegions: Record<string, Region[]> = {
  rsAutoPlanarSrf: [
    {
      box: [3, 12, 40, 77],
      pin: [15, 65],
      zh: ['平面线网', '把围住区域的线都选上，包括中间的分隔线。'],
      en: [
        'Input linework',
        'Include both the perimeter and the internal dividers.'
      ]
    },
    {
      box: [9, 30, 10, 26],
      pin: [14, 43],
      zh: [
        '内圈',
        '小闭合圈也会参与区域识别。想保留孔洞，检查内圈是否也被选中。'
      ],
      en: [
        'Inner loop',
        'Nested loops participate in region detection. Check the centre selection if you need a hole.'
      ]
    },
    {
      box: [58, 14, 18, 69],
      pin: [69, 67],
      zh: ['保留区域', '示意图中有颜色的区域会各自生成独立曲面。'],
      en: [
        'Kept regions',
        'Each coloured region in this example becomes a separate surface.'
      ]
    },
    {
      box: [75, 47, 21, 38],
      pin: [92, 69],
      zh: [
        '取消选择',
        '单击不要的区域，再点一次可恢复。确认选中数量后按 Enter。'
      ],
      en: [
        'Excluded region',
        'Click a region to deselect it or click again to restore it. Check the count and press Enter.'
      ]
    }
  ],
  rsSectionSweep: [
    {
      box: [2, 3, 94, 17],
      pin: [80.02, 11.5],
      zh: [
        '轨迹与断面',
        '先指定沿哪条线走，再选择要扫过去的断面。两组都可以多选。'
      ],
      en: [
        'Rails and sections',
        'Pick paths first, then the profiles to sweep. Both sets accept multiple curves.'
      ]
    },
    {
      box: [3, 20, 92, 7],
      pin: [65, 23.5],
      zh: ['断面参考点', '在断面上点一个基准位置，例如栏杆底边的中点。'],
      en: [
        'Profile anchor',
        'Pick an anchor on the section, such as the midpoint of the bottom edge.'
      ]
    },
    {
      box: [2, 27, 94, 9],
      pin: [80.02, 31.5],
      zh: ['参考曲面', '指定控制断面朝向的面。比如沿屋面边缘走，就选屋面。'],
      en: [
        'Reference surface',
        'Choose the surface that guides orientation, such as a roof along its edge.'
      ]
    },
    {
      box: [2, 39, 94, 15],
      pin: [80.02, 46.5],
      zh: [
        '类型与间距',
        '对齐曲面时沿轨迹取样，间距单位为米。弯急的地方可以适当缩小。'
      ],
      en: [
        'Mode and spacing',
        'Align to Surface samples the rail in metres. Reduce spacing for tighter turns.'
      ]
    },
    {
      box: [2, 54, 94, 12],
      pin: [80.02, 60],
      zh: ['旋转与镜像', '上下颠倒时可以试 180°。左右反了再试镜像。'],
      en: [
        'Rotate or mirror',
        'Try 180° for an upside-down profile. Mirror it if the sides are reversed.'
      ]
    },
    {
      box: [2, 76, 96, 22],
      pin: [46, 87],
      zh: ['预览和生成', '核对轨迹起点和拐弯处。更新预览后点生成。'],
      en: [
        'Preview and create',
        'Check rail starts and corners. Refresh the preview before creating the sweep.'
      ]
    }
  ],
  rsSectionSweepTop: [
    {
      box: [2, 3, 94, 24],
      pin: [80.02, 15],
      zh: ['三个输入', '轨迹线、断面线和参考点决定路径、形状与放置位置。'],
      en: [
        'Three inputs',
        'Rails, profiles and the anchor determine the path, shape and placement.'
      ]
    },
    {
      box: [2, 27, 94, 9],
      pin: [80.02, 31.5],
      zh: [
        '参考曲面停用',
        'Top 走向以世界 Z 轴作为向上方向，不需要选参考曲面。'
      ],
      en: [
        'Surface disabled',
        'Roadlike Top uses world Z as up and needs no reference surface.'
      ]
    },
    {
      box: [2, 39, 94, 8],
      pin: [73, 43],
      zh: [
        '放样类型',
        '希望断面尽量保持直立时可试 Top 走向。自由扭转则随轨迹变化。'
      ],
      en: [
        'Sweep mode',
        'Try Roadlike Top to keep the section upright. Free Form follows the rail.'
      ]
    },
    {
      box: [2, 47, 94, 18],
      pin: [80.02, 56],
      zh: ['间距与方向', '采样间距在这里停用，仍可调整旋转和镜像。'],
      en: [
        'Orientation',
        'Spacing is inactive here. Rotation and mirroring are still available.'
      ]
    },
    {
      box: [2, 67, 96, 31],
      pin: [43, 82.5],
      zh: ['检查结果', '窗口开着时可以修改源曲线，观察扫掠预览是否随之更新。'],
      en: [
        'Check the preview',
        'Edit the source curves with the window open and watch the preview update.'
      ]
    }
  ],
  rsLoftCurvesPairs: [
    {
      box: [4, 14, 39, 77],
      pin: [12, 41],
      zh: ['选取顺序', '按 A、B、C 的顺序逐条点选。每一对都使用相邻的两条线。'],
      en: [
        'Selection order',
        'Pick A, B and C in sequence. Each pair uses consecutive curves.'
      ]
    },
    {
      box: [21, 14, 7, 77],
      pin: [24, 71],
      zh: ['共用中间线', 'B 既是第一组的结束线，也是第二组的起始线。'],
      en: ['Shared section', 'B ends the first pair and starts the next one.']
    },
    {
      box: [56, 18, 23, 64],
      pin: [69, 30],
      zh: ['第一段', 'A 和 B 之间生成第一段放样。'],
      en: ['First span', 'The first loft joins A to B.']
    },
    {
      box: [73, 18, 22, 64],
      pin: [85, 68],
      zh: ['第二段', 'B 和 C 之间再生成一段，不会自动从 C 接回 A。'],
      en: [
        'Second span',
        'B and C form the next span. The command does not close from C to A.'
      ]
    }
  ],
  rsRandomOffsetSrf: [
    {
      box: [2, 3, 94, 11],
      pin: [80.02, 8.5],
      zh: ['选取物体', '在 Rhino 中选曲面或多重曲面，回车后检查数量。'],
      en: [
        'Pick objects',
        'Select surfaces or polysurfaces in Rhino, press Enter and check the count.'
      ]
    },
    {
      box: [2, 14, 94, 19],
      pin: [80.02, 23.5],
      zh: ['厚度范围', '每个物体取一个值。最小和最大相等时，可以统一厚度。'],
      en: [
        'Thickness range',
        'Each object gets one value. Equal limits give uniform thickness.'
      ]
    },
    {
      box: [2, 33, 94, 10],
      pin: [63, 38],
      zh: ['偏移方向', '按物体法线决定正反。居中时每侧偏移总厚度的一半。'],
      en: [
        'Direction',
        'The object normal determines the side. Centred offsets use half the thickness on each side.'
      ]
    },
    {
      box: [2, 43, 94, 19],
      pin: [80.02, 52.5],
      zh: ['实体与延伸', '生成实体尝试封住侧面。延伸曲面处理相邻面的连接处。'],
      en: [
        'Solid and extend',
        'Solid attempts to close the sides. Extend handles joins between adjacent faces.'
      ]
    },
    {
      box: [2, 62, 94, 29],
      pin: [66, 76.5],
      zh: ['预览状态', '先检查成功和失败数量。预览缺面时减小厚度再试。'],
      en: [
        'Preview status',
        'Check successes and failures. Try a smaller offset if faces are missing.'
      ]
    }
  ],
  rsSurfaceGap: [
    {
      box: [3, 16, 39, 68],
      pin: [14, 59],
      zh: [
        '选两侧',
        '示意图中两张独立的面共用一条边。两张面都选上会各自退让。'
      ],
      en: [
        'Both sides',
        'The two independent panels share an edge. Both inset if selected together.'
      ]
    },
    {
      box: [72, 5, 9, 78],
      pin: [76, 32],
      zh: ['缝宽', '单侧退让 5 毫米，平齐的相邻两板之间就留出约 10 毫米。'],
      en: [
        'Gap width',
        'A 5 mm inset on each coplanar panel leaves about 10 mm between them.'
      ]
    },
    {
      box: [78, 15, 19, 70],
      pin: [90, 68],
      zh: ['外边也退让', '虚线是原始边界。每张面沿周边内缩，外轮廓也会改变。'],
      en: [
        'Outer edges',
        'Dashed lines show the old perimeter. Outer edges inset as well as the shared edge.'
      ]
    }
  ]
}
