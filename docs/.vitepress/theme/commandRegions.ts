import type { Region } from './studioRegions'

import { architectureRegions } from './architectureRegions.ts'
import { siteRegions, commandTabs as siteTabs } from './siteRegions.ts'
import { curveRegions, curveTabs } from './curveRegions.ts'
import { surfaceRegions, surfaceTabs } from './surfaceRegions.ts'
import { meshRegions, meshTabs } from './meshRegions.ts'
import { selectionRegions, selectionTabs } from './selectionRegions.ts'
import { layerRegions, layerTabs } from './layerRegions.ts'
import { facadeRegions, facadeTabs } from './facadeRegions.ts'
import { subdRegions, subdTabs } from './subdRegions.ts'
import { dynamicRegions, dynamicTabs } from './dynamicRegions.ts'
import { materialRegions, materialTabs } from './materialRegions.ts'
import { drawingRegions, drawingTabs } from './drawingRegions.ts'
import { physicsRegions, physicsTabs } from './physicsRegions.ts'
import {
  analysisToolsRegions,
  analysisToolsTabs
} from './analysisToolsRegions.ts'
import { viewToolsRegions, viewToolsTabs } from './viewToolsRegions.ts'
import { utilityRegions, utilityTabs } from './utilityRegions.ts'
import { funToolsRegions, funToolsTabs } from './funToolsRegions.ts'
import { outsideRegions, outsideTabs } from './outsideRegions.ts'
import {
  buildingExamplesRegions,
  buildingExamplesTabs
} from './buildingExamplesRegions.ts'
export const commandTabs = {
  ...buildingExamplesTabs,
  ...outsideTabs,
  ...funToolsTabs,
  ...utilityTabs,
  ...viewToolsTabs,
  ...analysisToolsTabs,
  ...physicsTabs,
  ...drawingTabs,
  ...materialTabs,
  ...dynamicTabs,
  ...subdTabs,
  ...facadeTabs,
  ...layerTabs,
  ...selectionTabs,
  ...siteTabs,
  ...curveTabs,
  ...surfaceTabs,
  ...meshTabs
}
export const commandRegions: Record<string, Region[]> = {
  ...buildingExamplesRegions,
  ...outsideRegions,
  ...funToolsRegions,
  ...utilityRegions,
  ...viewToolsRegions,
  ...analysisToolsRegions,
  ...physicsRegions,
  ...drawingRegions,
  ...materialRegions,
  ...dynamicRegions,
  ...subdRegions,
  ...facadeRegions,
  ...layerRegions,
  ...selectionRegions,
  rsMenu: [
    {
      box: [1, 6, 26, 92],
      pin: [24, 11],
      zh: [
        '分类',
        '想画门就先选“建筑”。向下滚动左栏可以找到出图、分析、视角等分类。'
      ],
      en: [
        'Categories',
        'Choose Architecture to find doors. Scroll down the left column for Drafting, Analysis and View.'
      ]
    },
    {
      box: [30, 6, 50, 5],
      pin: [74, 8],
      zh: [
        '搜索',
        '按 Ctrl+F，输入“墙”或 rsWall。搜索会同时检查命令名和中英文功能介绍，结果可能跨越多个分类。'
      ],
      en: [
        'Search',
        'Press Ctrl+F and enter a name such as rsWall or a keyword. Search checks names and descriptions in both languages across categories.'
      ]
    },
    {
      box: [29, 16, 70, 15],
      pin: [81, 21],
      zh: [
        '运行命令',
        '左边是功能名称，右边是可输入的 Rhino 命令。点击一行，或用上下方向键选中后按 Enter。'
      ],
      en: [
        'Run a command',
        'The label is on the left and the Rhino command is on the right. Click a result or use the arrow keys and press Enter.'
      ]
    },
    {
      box: [87, 0, 12, 6],
      zh: [
        '设置',
        '这里能调整菜单大小、选择悬停或点击切换分类，还能设置 Rhino 启动时是否显示 RS 按钮。'
      ],
      en: [
        'Settings',
        'Change the menu size, switch categories by hover or click, and choose whether to show the RS button on startup.'
      ]
    },
    {
      box: [81, 6, 18, 5],
      pin: [84, 9],
      zh: [
        '语言与外观',
        '点 EN 查看英文名称，点深色切换背景。工具列语言另由 rsToolCN 和 rsToolEN 控制。'
      ],
      en: [
        'Language and theme',
        'Switch the menu language or change its theme. Use rsToolCN and rsToolEN for the toolbar language.'
      ]
    }
  ],
  ...architectureRegions,
  ...siteRegions,
  ...curveRegions,
  ...surfaceRegions,
  ...meshRegions,
  rsArchiGrid: [
    {
      box: [1, 3, 42, 91],
      pin: [38, 46],
      zh: [
        '轴网预览',
        '数字轴从左到右排列，字母轴从下到上排列。每加一跨，先在预览里检查轴线位置。'
      ],
      en: [
        'Grid preview',
        'Numbers run left to right and letters run bottom to top. Check the grid after adding each bay.'
      ]
    },
    {
      box: [45, 14, 46, 8],
      pin: [88, 18],
      zh: [
        '四边设置',
        '上开和下开控制数字轴，左进和右进控制字母轴。两侧累计到同一位置时只画一条轴线。'
      ],
      en: [
        'Four edges',
        'Top and bottom define numbered axes. Left and right define lettered axes. Matching positions merge.'
      ]
    },
    {
      box: [45, 22, 49, 54],
      pin: [69, 50],
      zh: [
        '添加一跨',
        '点常用跨度可直接添加。非标准开间就在新间距里输入数值，点添加一跨。选错时只删列表中的那一行。'
      ],
      en: [
        'Add a bay',
        'Click a preset to append it or enter New spacing and click Add Bay. Select a row and remove it to correct a single bay.'
      ]
    },
    {
      box: [45, 67, 30, 23],
      pin: [54, 85.2],
      zh: [
        '放置轴网',
        '整套轴网点生成轴网后指定基点。只需单独补一条轴线，可以选手动画直线或圆弧。'
      ],
      en: [
        'Place the grid',
        'Click Generate and pick a base point. To add a single axis, choose Draw Line or Draw Arc.'
      ]
    }
  ],
  rsBuildingArea2D: [
    {
      box: [1, 3, 58, 16],
      pin: [48, 10],
      zh: [
        '数据来源',
        '先选标高群组，再选建筑主体。需要从结果中扣掉的体量单独选为扣减物体。'
      ],
      en: [
        'Sources',
        'Pick the elevation group, then the building bodies. Select any volumes to subtract separately.'
      ]
    },
    {
      box: [1, 19, 58, 38],
      enBox: [1, 20, 60, 40],
      pin: [37, 25],
      zh: [
        '计算设置',
        '比方案时可以先做几何估算。要看按层计容的初步结果或比较不同净高区域，再切换整层计容估算或精细模式。'
      ],
      en: [
        'Calculation settings',
        'Use Geometric estimate for a quick comparison. Choose Whole-floor FAR estimate for regular floors or Detailed to compare clear-height bands.'
      ]
    },
    {
      box: [1, 64, 58, 17],
      enBox: [1, 64, 60, 20],
      pin: [47, 74],
      zh: [
        '进度',
        '点开始计算。如果无法开始，先看按钮下面是否还提示缺少标高群组或建筑主体。'
      ],
      en: [
        'Progress',
        'Start the calculation. If the button is unavailable, check the message below for missing levels or building bodies.'
      ]
    },
    {
      box: [60, 3, 37, 88],
      enBox: [63, 3, 34, 89],
      pin: [92, 12],
      zh: [
        '逐层结果',
        '对照楼层检查数值和提示。如果某层结果意外为空，先检查对应高度能否切出闭合轮廓。'
      ],
      en: [
        'Level results',
        'Review each level and its warnings. If a result is unexpectedly empty, check for a closed section at that height.'
      ]
    },
    {
      box: [1, 85, 58, 13],
      pin: [44, 92],
      zh: [
        '输出',
        '勾选要写入 Rhino 的轮廓、面积面、面积标签或面积表，再点生成到 Rhino。只要电子表格就选导出 XLSX。'
      ],
      en: [
        'Output',
        'Select outlines, area surfaces, labels or the area table before generating in Rhino. Choose Export XLSX for a spreadsheet.'
      ]
    }
  ],
  rsQuickNest: [
    {
      box: [2, 1, 92, 7],
      pin: [27, 5],
      zh: [
        '选择物体',
        '选择平面零件或共面群组。顶部显示模型单位和世界 XY 平面，先核对尺寸单位。'
      ],
      en: [
        'Select objects',
        'Pick flat parts or coplanar groups. Check the displayed document units and World XY plane.'
      ]
    },
    {
      box: [2, 8, 92, 25],
      pin: [32, 18],
      zh: [
        '板材和间距',
        '先填单张板的宽高。零件间距是同一张板上零件之间的距离，板材间距控制不同板在视口里的间隔。'
      ],
      en: [
        'Sheet and gaps',
        'Set the sheet size. Part spacing separates pieces on one sheet. Sheet spacing separates sheets in the viewport.'
      ]
    },
    {
      box: [2, 33, 92, 22],
      pin: [31, 44],
      zh: [
        '排序与旋转',
        '可先按面积降序试排。板材有纹理方向时，关闭允许旋转，避免零件被转向。'
      ],
      en: [
        'Order and rotation',
        'Try descending area order first. Disable rotation to keep parts aligned with the grain.'
      ]
    },
    {
      box: [2, 73, 92, 20],
      pin: [79, 82],
      zh: [
        '预览与生成',
        '先算预览，在视口核对板数、排布和编号。改了间距或旋转设置要重新计算，确认后再生成。'
      ],
      en: [
        'Preview and generate',
        'Update the preview and inspect the layout and labels. Recalculate after changing spacing or rotation before generating.'
      ]
    }
  ],
  rsGradientChangeByCrv: [
    {
      box: [2, 2, 93, 17],
      pin: [57, 9],
      zh: [
        '输入选择',
        '先选要变化的物体，再选干扰曲线。可以用一排相同的百叶和一条斜线来试。'
      ],
      en: [
        'Input',
        'Pick the target objects and then the attractor curves. Try a row of identical louvers and a diagonal line.'
      ]
    },
    {
      box: [2, 20, 48, 6],
      pin: [46, 23],
      zh: [
        '变换类型',
        '打开需要的变换页签，分别设近端值和远端值。Jitter 用来给规律的变化加一点随机扰动。'
      ],
      en: [
        'Transform tabs',
        'Enable the transforms you need and set near and far values. Jitter adds random variation.'
      ]
    },
    {
      box: [3, 27, 89, 23],
      pin: [50, 39],
      zh: [
        '趋势图',
        '从左往右表示离曲线越来越远。把中间控制点往上拖，中段的效果就更接近远端设定。'
      ],
      en: [
        'Trend graph',
        'Distance increases from left to right. Raise an intermediate point to move those objects closer to the far-end setting.'
      ]
    },
    {
      box: [3, 50, 89, 17],
      pin: [49, 53],
      zh: [
        '编辑趋势',
        '加点后拖动控制点，或输入 X、Y。也可以从文档导入曲线。想从头试，点击重置。'
      ],
      en: [
        'Edit the trend',
        'Add and drag a point or enter X and Y. Import a document curve or use Reset to start over.'
      ]
    },
    {
      box: [2, 69, 93, 22],
      pin: [81, 76],
      zh: ['检查结果', '看视口预览，决定是否隐藏原始物体。满意后点确认变换。'],
      en: [
        'Apply',
        'Review the viewport preview and decide whether to hide the originals before applying the transform.'
      ]
    }
  ]
}
