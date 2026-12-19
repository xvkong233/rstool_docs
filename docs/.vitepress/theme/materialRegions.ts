import type { Region } from './studioRegions'
export const materialTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {}
export const materialRegions: Record<string, Region[]> = {
  rsQuickColor: [
    {
      box: [2, 1, 94, 10],
      pin: [75, 6],
      zh: [
        '配色模板',
        '选择一套配色，再点模板里的色块，让下方色板展示相关色。'
      ],
      en: [
        'Palette template',
        'Choose a template and click a template swatch to narrow the palette below.'
      ]
    },
    {
      box: [2, 11, 94, 14],
      pin: [28, 16],
      zh: ['全部颜色', '点「全部」回到完整色板。'],
      en: ['All colors', 'Choose All to return to the full palette.']
    },
    {
      box: [2, 26, 94, 58],
      pin: [65, 51],
      zh: ['点色块应用', '关闭颜色和材质同步后，左键给显示色，右键给材质。'],
      en: [
        'Apply a swatch',
        'With combined mode off, left-click for display color and right-click for material.'
      ]
    },
    {
      box: [2, 84, 94, 7],
      pin: [29, 87],
      zh: [
        '作用范围',
        '先选物体或图层。选择图层时，同层其他随层对象也会改变。'
      ],
      en: [
        'Scope',
        'Target objects or layers. Changing a layer affects other objects that follow it.'
      ]
    },
    {
      box: [2, 91, 94, 8],
      pin: [70, 95],
      zh: [
        '同步和透明度',
        '勾选同步后，颜色和材质一起改。底部数值从 0 到 100，越大越透明。'
      ],
      en: [
        'Combined mode and transparency',
        'Change both color and material together. Higher values up to 100 increase transparency.'
      ]
    }
  ],
  rsPickMaterial: [
    {
      box: [6, 14, 38, 66],
      pin: [15, 25],
      zh: ['定位材质', '先找到想编辑的部位，放大后点到实际使用该材质的表面。'],
      en: [
        'Find a finish',
        'Zoom in on the surface using the material you want.'
      ]
    },
    {
      box: [17, 21, 16, 56],
      pin: [28, 52],
      zh: [
        '直接点选',
        '图中橙色点落在木饰面上。点击背景或框选无法准确取到材质。'
      ],
      en: [
        'Click directly',
        'The orange dot lands on the wood finish. Use a direct click on the target.'
      ]
    },
    {
      box: [64, 14, 23, 72],
      pin: [82, 65],
      zh: [
        '打开对应材质',
        '命令尝试跳到材质面板里的 Oak。修改共享材质会影响使用它的其他物体。'
      ],
      en: [
        'Open the material',
        'The command tries to open Oak in the material editor. Edits affect objects sharing it.'
      ]
    }
  ],
  rsPaintBucket: [
    {
      box: [8, 16, 11, 69],
      pin: [13, 42],
      zh: [
        '先吸取',
        '左侧第一块是木饰面样板。点一下，确认命令行显示正确材质名。'
      ],
      en: [
        'Sample first',
        'Pick the wood panel and check its material name on the command line.'
      ]
    },
    {
      box: [20, 16, 22, 69],
      pin: [34, 64],
      zh: ['再点目标', '依次点中间和右侧板件。普通物体按整个对象赋材质。'],
      en: [
        'Paint the targets',
        'Click the middle and right panels. An ordinary object receives the material as a whole.'
      ]
    },
    {
      box: [58, 16, 34, 69],
      pin: [78, 42],
      zh: [
        '完成涂刷',
        '三块板现在共用一种材质。按 Enter 或 Esc 结束并保留已经写入的结果。'
      ],
      en: [
        'Finish',
        'All panels now use one material. Enter and Esc both finish and retain applied strokes.'
      ]
    }
  ],
  rsAutoBoxMapping: [
    {
      box: [8, 14, 33, 72],
      pin: [21, 33],
      zh: ['初始尺寸', '同一块板上出现了八列图案。尺寸越小，纹理重复得越密。'],
      en: [
        'Initial size',
        'Eight columns cover this face. Smaller mapping sizes repeat the pattern more often.'
      ]
    },
    {
      box: [61, 15, 30, 69],
      pin: [69, 42],
      zh: ['尺寸加倍', '只把映射盒放大一倍，板件大小保持不变。'],
      en: [
        'Double the size',
        'Only the mapping box doubles. Geometry stays the same size.'
      ]
    },
    {
      box: [62, 48, 30, 47],
      pin: [85, 71],
      zh: [
        '查看比例',
        '同样宽度现在只排四列。实际效果还取决于材质本身的重复设置。'
      ],
      en: [
        'Check scale',
        'Four columns now span the same width. Texture repeat settings also affect the result.'
      ]
    }
  ],
  rsPBRToCustomMaterial: [
    {
      box: [7, 12, 35, 23],
      pin: [23, 20],
      zh: [
        '选择使用 PBR 的物体',
        '从物体开始选。同一种 PBR 材质用在多件物体上时可以一起处理。'
      ],
      en: [
        'Pick objects',
        'Select objects using PBR materials. Multiple objects can share a source material.'
      ]
    },
    {
      box: [64, 29, 23, 43],
      pin: [70, 43],
      zh: ['基础外观', '转换后检查基础色、基础贴图和透明度。'],
      en: [
        'Base appearance',
        'Check base color, bitmap and transparency after conversion.'
      ]
    },
    {
      box: [60, 71, 32, 17],
      pin: [82, 78],
      zh: [
        '反射归零',
        '右图只示意保留下来的基础颜色。反射设为零，金属感、粗糙度等效果会变。'
      ],
      en: [
        'No reflection',
        'Only the base color is illustrated. Reflection is set to zero and metallic or roughness effects change.'
      ]
    }
  ]
}
