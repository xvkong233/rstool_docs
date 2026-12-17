// Left, top, width and height as percentages of each bilingual screenshot.
type Box = [number, number, number, number]
export type Region = {
  box: Box
  enBox?: Box
  pin?: [number, number]
  zh: [string, string]
  en: [string, string]
}

export const studioRegions: Record<'image' | 'vector' | 'layout', Region[]> = {
  image: [
    {
      box: [0, 0, 100, 8.5],
      enBox: [0, 0, 100, 10],
      zh: [
        '文档栏',
        '上方的标签用来切换图片和工程。想把另一张图叠到当前效果图上，用「导入图像」。要分开处理两张图，用「打开图像」。'
      ],
      en: [
        'Documents',
        'Switch between images and projects using the tabs. Import Image adds a layer to this document. Open Image gives the picture its own tab.'
      ]
    },
    {
      box: [0, 15, 3.5, 80],
      zh: [
        '工具栏',
        '左边选工具，上方第二行跟着变。选画笔可以调尺寸和硬度，选魔棒可以调容差。底部两个色块显示前景色和背景色。'
      ],
      en: [
        'Tools',
        'Pick a tool on the left. The options above the canvas change with it. Set size and hardness for the brush, or tolerance for the wand. The swatches at the bottom show foreground and background colors.'
      ]
    },
    {
      box: [5, 16, 72, 80],
      enBox: [5, 18, 72, 78],
      zh: [
        '画布',
        '在这里修图。滚轮缩放，按住右键拖动画布。样例左边是练习图，右边的教学文字也在画布里，隐藏「教学说明」图层就能收起。'
      ],
      en: [
        'Canvas',
        'Scroll to zoom and right-drag to pan. In this sample the photograph and the instructions are both on the canvas. Hide the Walkthrough layer to remove the instructions.'
      ]
    },
    {
      box: [77.5, 14, 22.5, 25],
      enBox: [77.5, 16, 22.5, 25],
      zh: [
        '右侧面板',
        '点顶部图标切换属性、调整、图层、导航和历史。图中打开的是「图层」，可以改混合模式和不透明度。要调亮暗，切到「调整」添加曲线或色阶。'
      ],
      en: [
        'Panels',
        'Switch between Properties, Adjustments, Layers, Navigator, and History. Layers shows blend mode and opacity. In Adjustments, add Curves or Levels to change the tonal range.'
      ]
    },
    {
      box: [77.5, 46, 22.5, 25],
      enBox: [77.5, 48, 22.5, 25],
      zh: [
        '图层与蒙版',
        '点眼睛比较前后效果，点锁保护底图。中间的色调图层有两个缩略图，左边是图层内容，右边黑白相间的是蒙版。动笔前先确认选中了哪一个。'
      ],
      en: [
        'Layers and masks',
        'Toggle the eye to compare versions and lock the base image to protect it. The middle row has two thumbnails. Select the left one for layer content or the black-and-white one for the mask.'
      ]
    }
  ],
  vector: [
    {
      box: [0, 0, 100, 10],
      pin: [68, 5],
      zh: [
        '文件与画幅',
        '在最上方打开或保存 SVG、设置导出格式和 DPI。改画板大小时先选单位，填入宽高再点勾号。相机及旁边的箭头按钮用于截取 Rhino 视图和交换线稿。'
      ],
      en: [
        'File and size',
        'Open or save SVGs and set the export format and DPI. To resize the artboard, choose units, enter the width and height, and click the check mark. The Rhino controls capture views and transfer linework.'
      ]
    },
    {
      box: [0, 10.5, 91, 9],
      zh: [
        '分析图工具',
        '画流线时先选直线、曲线或箭头画笔。顺滑控制手绘曲线的平滑程度，细端和粗端控制画笔宽度。已有路径也能直接加箭头。'
      ],
      en: [
        'Analysis',
        'Choose a straight arrow, a curve, or the arrow brush. Smooth controls freehand smoothing. Thin and Thick set brush widths. You can also add an arrowhead to an existing path.'
      ]
    },
    {
      box: [0, 30, 3, 59],
      zh: [
        '绘图工具',
        '用左侧箭头选择、移动和缩放对象。路径工具可以逐点画折线，拖出控制柄就能画曲线。用文字工具在总图旁加标注。'
      ],
      en: [
        'Drawing tools',
        'Use the pointer to select, move, and resize objects. With the Path tool, click to place corners or drag out handles for curves. Add a label with the Text tool.'
      ]
    },
    {
      box: [4, 32, 72, 60],
      zh: [
        '画板',
        '左上是参考图，左下是流线练习区。滚轮放大路口，按住右键拖动查看另一端。左下角的百分比只影响查看倍率。'
      ],
      en: [
        'Artboard',
        'The exercise is below the reference plan. Scroll to zoom in on the road and right-drag to see the other end. The percentage at bottom left only changes view magnification.'
      ]
    },
    {
      box: [77, 30, 23, 37],
      zh: [
        '属性',
        '先在画板选中对象，再到这里改外观。线条可以调颜色、宽度和虚线间隔，闭合区域还可以设置填充。显示「未选择对象」时，先点画板上的图形。'
      ],
      en: [
        'Properties',
        'Select artwork to edit its appearance. Change the color, width, or dash pattern of a stroke, or fill a closed shape. If the panel says No selection, click an object on the artboard.'
      ]
    },
    {
      box: [77, 67, 23, 28],
      zh: [
        '图层',
        '把底图、流线和文字分层。点眼睛临时隐藏一层，点锁防止误选。绘制新对象前，先点要放入的图层。'
      ],
      en: [
        'Layers',
        'Keep the plan, routes, and labels on separate layers. Toggle the eye to hide a layer or lock it to prevent edits. Select the destination layer before drawing.'
      ]
    }
  ],
  layout: [
    {
      box: [0, 8, 9.5, 92],
      zh: [
        '页面与母版',
        '左边点缩略图换页，底部可以添加、复制或移动页面。做每页都有的页眉和页码时，切到「母版」统一设置。'
      ],
      en: [
        'Pages and parents',
        'Click a thumbnail to switch pages. Add, duplicate, or move pages at the bottom. Switch to Parents to set up repeated headers and page numbers.'
      ]
    },
    {
      box: [9.5, 8, 43, 6],
      zh: [
        '排版工具',
        '从左到右可以选择对象、画文字框、表格、目录框和图片框，也能置入 PDF 图纸。选好工具，再到纸上拖出所需范围。'
      ],
      en: [
        'Frame tools',
        'Select objects or draw text, table, contents, and picture frames. You can also place a PDF drawing. Choose a tool and drag across the page to define its area.'
      ]
    },
    {
      box: [21.5, 23, 49, 69],
      enBox: [21.5, 29, 49, 65],
      zh: [
        '页面画布',
        '虚线标出页边距和分栏。拖动图框靠近相邻对象时会出现绿色对齐线。按住 Shift 拖动可以临时关闭吸附，方便微调。'
      ],
      en: [
        'Page canvas',
        'Dashed lines mark margins and columns. Green guides appear as you align frames with nearby objects. Hold Shift while dragging to bypass snapping for fine adjustments.'
      ]
    },
    {
      box: [82, 8, 18, 92],
      zh: [
        '属性与链接',
        '选页面时改纸张、页边距和分栏，选图框时改图片构图，选文字框时改字体与段落。「图层」控制显隐和锁定，「链接」用来更新或找回源文件。'
      ],
      en: [
        'Properties and links',
        'Select a page for paper size and margins, a picture frame for cropping, or a text frame for type settings. Use Layers for visibility and locks, and Links to refresh or locate source files.'
      ]
    },
    {
      box: [57, 8, 25, 6],
      enBox: [49, 14, 33, 5.5],
      zh: [
        '视图与预览',
        '用「单页」排封面，「对页」检查跨页图片，「连续页」通读整册。按 W 隐藏辅助线预览，再按一次回到编辑。'
      ],
      en: [
        'View and preview',
        'Use Single page for the cover, Facing for spreads, and Continuous for reading through the booklet. Press W to preview without guides and again to return to editing.'
      ]
    }
  ]
}
