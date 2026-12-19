import type { Region } from './studioRegions'
export const selectionTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {}
export const selectionRegions: Record<string, Region[]> = {
  rsSelectSimilar: [
    {
      box: [1, 7, 97, 16],
      pin: [41, 15],
      zh: [
        '限制查找范围',
        '全图查找选整个文档。只检查局部时点框选候选对象，从左往右框住对象，从右往左选相交对象。'
      ],
      en: [
        'Limit the search',
        'Search the document or pick a smaller scope. Drag right for a window selection or left for a crossing selection.'
      ]
    },
    {
      box: [1, 23, 36, 6],
      pin: [22, 26],
      zh: ['快速设置', '用推荐规则起步，也可以先全部清除，再只勾需要的条件。'],
      en: [
        'Start with rules',
        'Use Recommended or clear the list and enable only the conditions you need.'
      ]
    },
    {
      box: [2, 30, 91, 43],
      pin: [31, 47],
      zh: [
        '对照样本',
        '左列勾条件，中间列显示样本值。想跨层找相同尺寸，就取消所属图层。'
      ],
      en: [
        'Compare to sample',
        'Enable criteria on the left and read sample values in the middle. Clear the layer rule to match across layers.'
      ]
    },
    {
      box: [45, 61, 42, 27],
      pin: [61, 72],
      zh: ['允许差异', '数值右侧可单独设置容差。滚动列表查看几何量。'],
      en: [
        'Tolerances',
        'Set an allowed difference for each numeric test. Scroll down for geometric measures.'
      ]
    },
    {
      box: [1, 87.9, 96, 5.4],
      pin: [78, 90.6],
      zh: [
        '选择匹配对象',
        '检查启用的规则数。要保留原先选中的对象，勾选左下方的追加选项。'
      ],
      en: [
        'Apply matches',
        'Check the rule count. Enable Add to current selection at the lower left to keep the previous set.'
      ]
    }
  ],
  rsGradientSelcectByCrv: [
    {
      box: [4, 4, 88, 9],
      pin: [32, 9],
      zh: ['候选物体', '先框出参与筛选的整批对象，比如立面上的一组窗片。'],
      en: [
        'Candidates',
        'Pick the full set to filter, such as all panes on a facade.'
      ]
    },
    {
      box: [4, 14, 88, 8],
      pin: [53, 17],
      zh: [
        '干扰曲线',
        '可以选多条。每个物体按包围盒中心到最近曲线的距离参与计算。'
      ],
      en: [
        'Attractor curves',
        'Pick one or more curves. Each bounding box center is measured to the closest curve.'
      ]
    },
    {
      box: [5, 25, 89, 16],
      pin: [71, 36],
      zh: ['选择偏移', '向左拨，入选的机会增加。向右拨，入选的机会减少。'],
      en: [
        'Bias',
        'Drag left to raise selection probabilities or right to reduce them.'
      ]
    },
    {
      box: [5, 41, 89, 7],
      pin: [41, 44],
      zh: [
        '随机种子',
        '想换一批对象可点重新随机。要比较偏移效果，就保持种子不变。'
      ],
      en: [
        'Seed',
        'Reshuffle for a new sample. Keep the seed fixed while comparing bias.'
      ]
    },
    {
      box: [5, 48, 89, 17],
      pin: [66, 54],
      zh: ['靠近曲线优先', '默认远处更容易入选。勾选后，分布反过来。'],
      en: [
        'Prefer near',
        'Distant objects have priority by default. Check this box to reverse the gradient.'
      ]
    },
    {
      box: [3, 65, 91, 25.6],
      pin: [61, 87.1],
      zh: [
        '查看预览',
        '候选物体和曲线都选好才会显示预计数量，点确认选择应用。'
      ],
      en: [
        'Preview',
        'Pick both inputs to see the preview count, then confirm.'
      ]
    }
  ],
  rsSelectByPrintWidth: [
    {
      box: [3, 12, 93, 8],
      pin: [60, 16],
      zh: ['默认线宽', '没有具体毫米值的默认线宽单列一组。括号里是对象数量。'],
      en: [
        'Default width',
        'The default setting is listed separately. Parentheses show the object count.'
      ]
    },
    {
      box: [3, 19, 93, 27],
      pin: [39, 34],
      zh: [
        '选一个数值',
        '例如选 0.25 mm，来自图层或单独设置的有效线宽都参与比较。'
      ],
      en: [
        'Pick a width',
        'Choose 0.25 mm to include matching widths from both objects and layers.'
      ]
    },
    {
      box: [45, 77.7, 51, 10],
      pin: [57, 82.7],
      zh: ['应用', '点选择替换原选集。只想检查数量，可以取消。'],
      en: [
        'Apply',
        'Select replaces the current selection. Cancel after inspecting counts if needed.'
      ]
    }
  ],
  rsSelectBySrfEdgeCount: [
    {
      box: [5, 11, 39, 77],
      pin: [25, 44],
      zh: [
        '选取候选曲面',
        '左边四块面一起选。这里三角面各有三段裸边，矩形各有四段。'
      ],
      en: [
        'Candidate surfaces',
        'Select all four surfaces on the left. The triangles have three naked edges and the rectangles have four.'
      ]
    },
    {
      box: [58, 13, 18, 33],
      pin: [63, 24],
      zh: ['输入 3', '上方三角面符合要求，矩形被排除。'],
      en: ['Enter 3', 'The upper triangle matches. The rectangle is excluded.']
    },
    {
      box: [76, 54, 17, 32],
      pin: [85, 73],
      zh: ['方向不限', '下方三角面的方向不同，也会选中。'],
      en: [
        'Any orientation',
        'The lower triangle matches even though it points the other way.'
      ]
    }
  ],
  rsSelectHathByName: [
    {
      box: [3, 10, 93, 9],
      pin: [61, 14],
      zh: ['图案名', '列表只显示当前图中可选填充用到的图案名。'],
      en: [
        'Pattern names',
        'The list shows patterns used by selectable hatches in this document.'
      ]
    },
    {
      box: [3, 18, 93, 16],
      pin: [34, 26],
      zh: [
        '查看数量',
        '每种图案后面的数字是匹配数量。图中 Brick、Concrete 和 Glass 各有一个。'
      ],
      en: [
        'Count matches',
        'Each row gives a match count. This example has one hatch each for Brick, Concrete and Glass.'
      ]
    },
    {
      box: [48, 78.9, 50, 9.4],
      pin: [57, 83.6],
      zh: ['替换选集', '选中一行后点选择。想保留原选择时可取消退出。'],
      en: [
        'Replace selection',
        'Select a row and confirm. Cancel to keep the existing selection.'
      ]
    }
  ],
  rsRandomSelection: [
    {
      box: [6, 14, 37, 71],
      pin: [20, 32],
      zh: ['先选范围', '只框需要打散的对象。范围外的对象不参加抽取。'],
      en: [
        'Define a pool',
        'Select only objects to sample. Objects outside the pool are excluded.'
      ]
    },
    {
      box: [57, 14, 36, 71],
      pin: [69, 35],
      zh: ['逐个随机', '每个圆都有同样的入选机会，橙色表示这一次选中的圆。'],
      en: [
        'Independent draws',
        'Each circle has the same chance. Orange indicates this particular result.'
      ]
    },
    {
      box: [61, 54, 32, 33],
      pin: [85, 69],
      zh: [
        '数量会变化',
        '示意中选中了 10 个。即使百分比不变，下一次的数量和位置也可能变化。'
      ],
      en: [
        'Counts vary',
        'Ten circles are highlighted. Another run at the same percentage can change both count and locations.'
      ]
    }
  ]
}
