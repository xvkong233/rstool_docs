import type { Region } from './studioRegions'
export const layerTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {}
export const layerRegions: Record<string, Region[]> = {
  rsNewLayer: [
    {
      box: [5, 36, 39, 24],
      pin: [34, 48],
      zh: ['原来的当前层', 'Wall 在 Level 1 下面，勾号表示当前图层。'],
      en: [
        'Starting layer',
        'Wall is under Level 1. The check marks the current layer.'
      ]
    },
    {
      box: [56, 13, 39, 24],
      pin: [63, 23],
      zh: ['父层保持不变', '输入 Door 后，新图层沿用 Wall 的父层 Level 1。'],
      en: ['Same parent', 'Door inherits the parent of Wall, here Level 1.']
    },
    {
      box: [56, 60, 39, 24],
      pin: [84, 71],
      zh: ['切换到新层', '勾号移到 Door，接下来画的门会落到新层。'],
      en: [
        'New current layer',
        'The check moves to Door. New geometry goes on this layer.'
      ]
    }
  ],
  rsCloseObjLayer: [
    {
      box: [5, 13, 39, 24],
      pin: [17, 23],
      zh: ['点对象定位图层', '选 A 层的一个物体，就能定位整层。'],
      en: ['Pick by object', 'One object on A identifies the entire layer.']
    },
    {
      box: [56, 13, 39, 24],
      pin: [83, 23],
      zh: ['整层隐藏', '右图 A 层的两个对象都随图层隐藏，数据还在。'],
      en: [
        'Hide the layer',
        'Both objects on A disappear from view but remain in the file.'
      ]
    },
    {
      box: [56, 59, 39, 25],
      pin: [73, 72],
      zh: ['当前层保持开启', '当前层 C 和它的上级图层都会保留。'],
      en: [
        'Current layer stays on',
        'The current layer C and its ancestors stay visible.'
      ]
    }
  ],
  rsLockObjLayer: [
    {
      box: [5, 13, 39, 46],
      pin: [32, 31],
      zh: ['选取代表物体', 'A、B 各选一个就能锁定两层。同一层不用重复选。'],
      en: [
        'One pick per layer',
        'Pick one object on A and one on B. No need to select every object.'
      ]
    },
    {
      box: [56, 13, 39, 46],
      pin: [90, 34],
      zh: ['保持可见', '锁图标表示整层锁定，仍可参照这些物体绘图。'],
      en: [
        'Keep references visible',
        'The lock applies to the layer. Its objects remain visible as references.'
      ]
    },
    {
      box: [56, 59, 39, 25],
      pin: [72, 71],
      zh: ['当前层跳过', '当前图层 C 可继续绘图。要锁住它，先切换到其他层。'],
      en: [
        'Skip the current layer',
        'Continue drawing on C. Switch to another layer first to lock C.'
      ]
    }
  ],
  rsUnlockAllLayers: [
    {
      box: [5, 13, 39, 46],
      pin: [38, 27],
      zh: ['锁定的图层', '无需逐层点选。图中的 A、B 层都会参与处理。'],
      en: ['Locked layers', 'No picks are needed. Both A and B are processed.']
    },
    {
      box: [56, 13, 39, 46],
      pin: [90, 31],
      zh: ['全部解除层锁', '锁定和持久锁定状态一起清除，外部引用层跳过。'],
      en: [
        'Clear layer locks',
        'Both locks and persistent locking are cleared. Reference layers are skipped.'
      ]
    },
    {
      box: [56, 59, 39, 25],
      pin: [69, 70],
      zh: ['继续绘图', '当前层不变。物体本身单独加的锁仍需另外解除。'],
      en: [
        'Continue drawing',
        'The current layer stays the same. Individual object locks are separate.'
      ]
    }
  ],
  rsMoveLayerObjs: [
    {
      box: [5, 13, 39, 46],
      pin: [28, 31],
      zh: [
        '确定源层',
        '从 A、B 层各取一个参考物体。A 层另一个没选的物体也会移动。'
      ],
      en: [
        'Identify source layers',
        'Pick one object on A and one on B. The unselected object on A moves too.'
      ]
    },
    {
      box: [56, 13, 39, 46],
      pin: [68, 38],
      zh: ['源层留空', 'A 和 B 保留在图层面板中，后续还可以用。'],
      en: [
        'Keep the source layers',
        'A and B remain in the layer list for reuse.'
      ]
    },
    {
      box: [56, 59, 39, 25],
      pin: [84, 72],
      zh: [
        '目标层接收对象',
        '三个对象一起归入 C，和 C 原有的一个对象共四个。方块只表示数量。'
      ],
      en: [
        'Destination',
        'Three objects join the one already on C. The squares represent counts.'
      ]
    }
  ],
  rsMergeLayers: [
    {
      box: [5, 13, 39, 46],
      pin: [18, 26],
      zh: ['多选源图层', '第一次在图层列表选 A、B。合并范围由图层决定。'],
      en: ['Pick source layers', 'Select A and B in the first layer list.']
    },
    {
      box: [5, 59, 39, 25],
      pin: [34, 71],
      zh: ['单选目标层', '第二次只选 C。目标层会保留并成为当前图层。'],
      en: [
        'Choose a destination',
        'Pick C in the second list. It becomes the current layer.'
      ]
    },
    {
      box: [56, 13, 39, 24],
      pin: [76, 24],
      zh: [
        '检查合并结果',
        'A、B 没有子层，移空后可以删除。四个方块表示四个对象。'
      ],
      en: [
        'Check the result',
        'A and B have no children, so they can be removed. Four squares represent four objects.'
      ]
    }
  ],
  rsAssignLayerMaterialToObj: [
    {
      box: [10, 12, 28, 21],
      pin: [24, 21],
      zh: ['材质随层', '图层 A 使用橡木材质，下方两件物体都从 A 继承。'],
      en: ['By layer', 'Both pieces inherit the oak material of layer A.']
    },
    {
      box: [55, 55, 18, 25],
      pin: [65, 69],
      zh: [
        '改成随物体',
        '只选左边这件。它现在直接指定橡木材质，换图层仍沿用该材质。'
      ],
      en: [
        'By object',
        'Select just the left piece. It now references oak directly and keeps it when moved.'
      ]
    },
    {
      box: [77, 55, 18, 25],
      pin: [88, 69],
      zh: ['未选对象不变', '另一件仍随图层，修改 A 的材质时它也会跟着变。'],
      en: [
        'Unselected piece',
        'The other piece still follows any material change on A.'
      ]
    }
  ],
  rsBlockObjectsToLayer: [
    {
      box: [2, 2, 95, 14],
      pin: [74, 10],
      zh: [
        '先看范围外实例',
        '示例中只选了一个实例，但另一个实例共用同一块定义，也会受到影响。'
      ],
      en: [
        'Outside instances',
        'One selected instance shares its definition with another one outside the selection.'
      ]
    },
    {
      box: [2, 16, 95, 20],
      pin: [32, 25],
      zh: ['目标层与块定义', 'Final 是目标图层。Window-01 是将修改的块定义。'],
      en: [
        'Destination and definition',
        'Final is the target layer. Window-01 is the definition that changes.'
      ]
    },
    {
      box: [58, 79.4, 41, 9.2],
      pin: [69, 84],
      zh: [
        '确认移动',
        '范围符合预期才确认。若只想移动外层实例，取消后用 Rhino 属性改图层。'
      ],
      en: [
        'Confirm move',
        'Proceed only for the intended scope. To move just the outer instance, cancel and use Rhino Properties.'
      ]
    }
  ],
  rsAssignRandomColorToLayer: [
    {
      box: [5, 13, 39, 46],
      pin: [28, 31],
      zh: ['找黑色层', 'A、B 的图层颜色为纯黑，都会参与随机分色。'],
      en: [
        'Black layers',
        'Both A and B have pure black layer colors and qualify.'
      ]
    },
    {
      box: [56, 13, 39, 46],
      pin: [77, 27],
      zh: ['随机分色', '同一层的随层对象使用相同颜色，图中只是一组示例色。'],
      en: [
        'Random colors',
        'Objects using By Layer color share the new layer color. Actual colors vary.'
      ]
    },
    {
      box: [56, 59, 39, 25],
      pin: [69, 72],
      zh: ['保留非黑色', 'Frame 原来是橙色，不会被覆盖。'],
      en: ['Keep existing colors', 'Frame is orange already and stays orange.']
    }
  ],
  rsAssignRandomMaterialToLayers: [
    {
      box: [5, 13, 39, 46],
      pin: [36, 29],
      zh: ['检查材质列', '横线表示尚未指定材质。图层已有显示色也能参与。'],
      en: [
        'Check material slots',
        'Dashes indicate empty material slots. Display color does not affect eligibility.'
      ]
    },
    {
      box: [56, 13, 39, 46],
      pin: [87, 32],
      zh: ['创建材质', '为 A、B 各建一个随机颜色材质，名称以 RM- 开头。'],
      en: [
        'New materials',
        'A and B get separate randomly colored materials named with the RM- prefix.'
      ]
    },
    {
      box: [56, 59, 39, 25],
      pin: [73, 72],
      zh: ['保留已有材质', 'Frame 已指定 M1，仍继续使用它。'],
      en: ['Retain existing material', 'Frame keeps its assigned M1 material.']
    }
  ],
  rsAutoSegColorToLayer: [
    {
      box: [5, 13, 39, 71],
      pin: [17, 43],
      zh: [
        '按层名识别',
        '示例使用 Wall、Tree 和 Road，分别匹配墙、树和道路的规则。'
      ],
      en: [
        'Match layer names',
        'Wall, Tree and Road match three separate color rules.'
      ]
    },
    {
      box: [56, 13, 39, 46],
      pin: [78, 27],
      zh: [
        '按规则着色',
        'Wall 变为灰色，Tree 变为绿色。规则来自层名，不分析几何形状。'
      ],
      en: [
        'Apply rules',
        'Wall turns gray and Tree turns green. Only the name is evaluated.'
      ]
    },
    {
      box: [56, 59, 39, 25],
      pin: [70, 71],
      zh: ['对照颜色', 'Road 使用另一档灰色。确认前可以在命令行核对目标色。'],
      en: [
        'Compare colors',
        'Road uses a different gray. Review target colors at the command line before applying.'
      ]
    }
  ],
  rsDeleteLayer: [
    {
      box: [2, 2, 95, 14],
      pin: [75, 10],
      zh: [
        '核对删除总数',
        '示例会删除 1 层、3 个模型对象和 1 个块定义，其中还有 1 个实例在层外。'
      ],
      en: [
        'Review totals',
        'This example removes one layer, three model objects and one block definition, including one instance outside the layer.'
      ]
    },
    {
      box: [2, 16, 95, 20],
      pin: [36, 25],
      zh: [
        '检查共享定义',
        'Study 是待删除的层。Window-01 是相关定义，其他层使用它的实例也会删除。'
      ],
      en: [
        'Inspect shared definitions',
        'Study is the layer. Deleting Window-01 also removes its instances on other layers.'
      ]
    },
    {
      box: [59, 79.4, 40, 9.2],
      pin: [70, 84],
      zh: [
        '决定是否继续',
        '发现仍需保留的块，点「否，取消」。确认范围无误再点「确认删除」。'
      ],
      en: [
        'Decide whether to proceed',
        'Cancel if a listed block is still needed. Choose Delete only after checking the scope.'
      ]
    }
  ]
}
