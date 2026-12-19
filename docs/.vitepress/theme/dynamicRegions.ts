import type { Region } from './studioRegions'
export const dynamicTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsDynamicComponent: [
    { key: 'rsDynamicComponent', zh: '组件选项', en: 'Component options' },
    {
      key: 'rsDynamicComponentEditor',
      zh: '组件编辑器',
      en: 'Component editor'
    }
  ]
}
export const dynamicRegions: Record<string, Region[]> = {
  rsDynamicComponent: [
    {
      box: [2, 4, 91, 12],
      pin: [26, 12],
      zh: [
        '执行开关门',
        '教学模板把开关门做成了按钮，点一次就能看门扇和把手一起转动。'
      ],
      en: [
        'Open and close',
        'The teaching template provides a button that turns both leaves and handles together.'
      ]
    },
    {
      box: [2, 16, 43, 23],
      pin: [27, 27],
      zh: [
        '调整尺寸',
        '门总宽和门总高控制外形。修改框宽或门扇厚度，只改变对应构件。'
      ],
      en: [
        'Dimensions',
        'Overall width and height define the opening. Frame width and leaf thickness adjust individual parts.'
      ]
    },
    {
      box: [2, 39, 44, 10],
      pin: [37, 43],
      zh: [
        '开启角度',
        '可以直接输入角度。下方单扇宽显示计算结果，跟着总宽等参数更新。'
      ],
      en: [
        'Opening angle',
        'Enter an angle directly. The read-only leaf width below follows the overall dimensions.'
      ]
    },
    {
      box: [2, 48, 91, 24],
      pin: [69, 59],
      zh: [
        '看联动说明',
        '这里说明哪些参数一起变化，遇到只读的计算值时先找它依赖的尺寸。'
      ],
      en: [
        'Read the relationships',
        'Use the description to trace calculated values back to editable dimensions.'
      ]
    },
    {
      box: [2, 72, 93, 7],
      pin: [49, 75],
      zh: [
        '重置、独立或分离',
        '重置还原默认值。要改一份独立模板可另存，确定不再联动才分离。'
      ],
      en: [
        'Reset, isolate or detach',
        'Reset to defaults or save a separate template. Detach only when links are no longer needed.'
      ]
    }
  ],
  rsDynamicComponentEditor: [
    {
      box: [2, 4, 92, 26],
      pin: [33, 14],
      zh: ['模板说明', '先写清名称、用途和参数范围。上方链接可打开内置指南。'],
      en: [
        'Template details',
        'Enter a name, purpose and useful parameter ranges. The link above opens the guide.'
      ]
    },
    {
      box: [2, 30, 91, 5],
      pin: [67, 32],
      zh: [
        '检查影响范围',
        '橙色提示显示模板会影响多少实例。示例只加载了教学模板，未放置实例。'
      ],
      en: [
        'Check the scope',
        'The orange line reports affected instances. This sample shows the teaching template with no placed instances.'
      ]
    },
    {
      box: [2, 35, 45, 19],
      pin: [30, 43],
      zh: [
        '节点层级',
        '展开门扇可见把手节点。拖到新的父节点前，先确认要跟随谁移动和旋转。'
      ],
      en: [
        'Node hierarchy',
        'Expand a leaf to see its handle. Check which parent should drive motion and rotation before reparenting.'
      ]
    },
    {
      box: [2, 54, 48, 32],
      pin: [28, 68],
      zh: [
        '编辑当前节点',
        '选中零件，再设置父节点和继承缩放。门把手通常只跟着门扇移动和转动。'
      ],
      en: [
        'Edit the node',
        'Set the parent and scaling inheritance. A handle usually follows translation and rotation without growing.'
      ]
    },
    {
      box: [2, 89, 95, 4.2],
      pin: [65, 91.1],
      zh: [
        '验证再保存',
        '先验证公式，检查预览，再保存模板并更新实例。放弃草稿不会应用这些修改。'
      ],
      en: [
        'Validate and save',
        'Validate formulas and inspect the preview before updating instances. Discard drops draft changes.'
      ]
    }
  ],
  rsDynamicComponentGuide: [
    {
      box: [1, 1, 96, 5],
      pin: [63, 4],
      zh: [
        '先选工作方式',
        '零件一起使用就从普通几何开始。需要重复装配的部分先做成独立动态组件。'
      ],
      en: [
        'Choose a workflow',
        'Start with geometry for one assembly. Build reusable parts as separate dynamic components.'
      ]
    },
    {
      box: [1, 5, 65, 4],
      pin: [32, 7],
      zh: [
        '按任务切换',
        '八个标签包含入门、面板、几何、公式、阵列、门案例、装配和交互动作。'
      ],
      en: [
        'Browse topics',
        'Eight tabs cover basics, panels, geometry, formulas, arrays, doors, assemblies and actions.'
      ]
    },
    {
      box: [2, 10, 94, 25],
      pin: [68, 24],
      zh: [
        '照着做一次',
        '先做一个简单组件，按指南顺序检查原点、节点、参数和保存步骤。'
      ],
      en: [
        'Follow the example',
        'Build a simple component and check its origin, nodes, parameters and save steps.'
      ]
    },
    {
      box: [2, 36, 94, 55],
      pin: [31, 49],
      zh: [
        '动手练习',
        '滚动查看示例，公式可以复制。粘贴前核对当前组件里是否有同名参数。'
      ],
      en: [
        'Try it',
        'Scroll for examples and copy formulas. Check the parameter names in your own template first.'
      ]
    }
  ],
  rsCreateDynamicComponent: [
    {
      box: [11, 14, 26, 72],
      pin: [27, 39],
      zh: ['分开建模', '门框和门扇分开做，把手也单独保留，便于分别设置参数。'],
      en: [
        'Model separate parts',
        'Keep frame, leaves and handles separate to assign independent parameters.'
      ]
    },
    {
      box: [62, 12, 26, 77],
      pin: [65, 79],
      zh: [
        '指定原点',
        '橙色点是这个例子的定位基准。选原点前先检查当前构造平面。'
      ],
      en: [
        'Set the origin',
        'The orange point is the insertion reference. Check the construction plane first.'
      ]
    },
    {
      box: [62, 12, 26, 77],
      pin: [83, 32],
      zh: [
        '创建后继续设规则',
        '虚线表示组件整体。创建后还要在组件编辑器里定义门扇和把手的关系。'
      ],
      en: [
        'Set behavior',
        'The dashed outline indicates one component. Define leaf and handle relationships in the editor.'
      ]
    }
  ],
  rsDynamicComponentInteract: [
    {
      box: [7, 22, 34, 64],
      pin: [22, 39],
      zh: ['关闭状态', '双开门示例的开启角度为 0°，两扇门在中间合拢。'],
      en: [
        'Closed',
        'The two leaves meet at the center with an opening angle of zero.'
      ]
    },
    {
      box: [59, 24, 34, 52],
      pin: [65, 49],
      zh: ['绕铰链旋转', '两边按模板中各自的旋转方向打开，把手跟随门扇。'],
      en: [
        'Rotate at hinges',
        'Each leaf follows its own rotation rule. Handles move with the leaves.'
      ]
    },
    {
      box: [63, 72, 25, 16],
      pin: [79, 81],
      zh: [
        '动作结束',
        '这个教学动作在 0° 与 90° 间切换。其他模板由自己的动作定义决定。'
      ],
      en: [
        'End state',
        'The teaching action switches between 0° and 90°. Other templates define their own steps.'
      ]
    }
  ],
  rsDetachDynamicComponent: [
    {
      box: [11, 12, 26, 76],
      pin: [23, 33],
      zh: ['带参数的实例', '原来可以在组件选项里输入门宽或使用开关门动作。'],
      en: [
        'Linked instance',
        'The original has a width parameter and a door action.'
      ]
    },
    {
      box: [62, 13, 27, 72],
      pin: [68, 34],
      zh: ['保留当前形态', '分离时按当前实例的摆放和造型生成普通几何。'],
      en: [
        'Preserve the shape',
        'The visible geometry keeps its current placement and shape.'
      ]
    },
    {
      box: [63, 37, 25, 47],
      pin: [83, 68],
      zh: ['单独修改', '分离后可单独改零件。该实例不再响应模板尺寸或动作。'],
      en: [
        'Edit directly',
        'The detached parts no longer respond to template dimensions or actions.'
      ]
    }
  ],
  rsPurgeDynamicComponentCache: [
    {
      box: [9, 12, 30, 36],
      pin: [17, 25],
      zh: ['仍在使用', '上面的两个实例都引用 A，A 会保留。'],
      en: ['Still in use', 'Both instances reference A, so it stays.']
    },
    {
      box: [16, 70, 17, 24],
      pin: [25, 82],
      zh: [
        '闲置定义',
        'B 是调整参数后留下的旧派生块，没有实例或模板再需要它。'
      ],
      en: [
        'Unused definition',
        'B is a former variant left after a parameter edit. No instance or template needs it.'
      ]
    },
    {
      box: [61, 13, 29, 57],
      pin: [79, 57],
      zh: ['清理后', 'A 和现有实例保持原状。看命令行了解实际移除了哪些类型。'],
      en: [
        'After cleanup',
        'A and its instances stay intact. The command line reports the types removed.'
      ]
    }
  ]
}
