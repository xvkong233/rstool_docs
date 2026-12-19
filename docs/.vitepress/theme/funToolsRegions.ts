import type { Region } from './studioRegions'
export const funToolsTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsIvy: [
    { key: 'rsIvy', zh: '生长', en: 'Growth' },
    { key: 'rsIvyStem', zh: '藤条', en: 'Stems' },
    { key: 'rsIvyLeaf', zh: '叶片', en: 'Leaves' }
  ],
  rsThreeBody: [
    { key: 'rsThreeBody', zh: '物理参数', en: 'Physics' },
    { key: 'rsThreeBodyDisplay', zh: '显示与轨迹', en: 'Display and trails' }
  ]
}
export const funToolsRegions: Record<string, Region[]> = {
  rsTxtReader: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '按原文行号定位',
        '输入行号可直接跳到指定段落。图中按正序列出每页前五行。'
      ],
      en: [
        'Jump to a line',
        'Enter the source line number to locate a passage. The diagram shows five lines per page in forward order.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '翻到下一页',
        '默认每页 25 行。若文字方向和阅读习惯相反，切换显示顺序。'
      ],
      en: [
        'Next page',
        'The default is 25 lines per page. Switch the display order if the lines read backwards.'
      ]
    }
  ],
  rsBrowser: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['打开网址', '在顶部地址栏输入网址，按 Enter 访问。'],
      en: ['Open a site', 'Enter a URL in the address bar and press Enter.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '浏览与重试',
        '用前进和后退切换历史页面。遇到加载失败，改好地址再刷新。'
      ],
      en: [
        'History and retry',
        'Use Back and Forward to revisit pages. Correct a failed address and reload.'
      ]
    }
  ],
  rs2Connect: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['先登录客户端', '保持本机 RSTool 客户端运行，核对账号和设备授权。'],
      en: [
        'Sign in first',
        'Keep the local RSTool client running and check your account and device authorization.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '回到 Rhino',
        '运行命令后看命令历史。提示授权有效，再执行刚才的操作。'
      ],
      en: [
        'Back in Rhino',
        'Check command history for confirmation, then repeat the interrupted action.'
      ]
    }
  ],
  rs2Status: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '查看连接',
        '先读命令历史里的连接消息。若正在初始化，等待 Rhino 空闲后再查。'
      ],
      en: [
        'Read the status',
        'Check the connection message first. If initialization is pending, wait until Rhino is idle and retry.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '核对实例与日志',
        '多开 Rhino 时对照实例和文档编号。遇到异常可按输出路径找到日志。'
      ],
      en: [
        'Instance and log',
        'Match the instance and document IDs when several sessions are open. Use the reported path to find the log.'
      ]
    }
  ],
  rs2DocumentSummary: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '当前文件',
        '先在 A 文件运行一次，记下文档编号、对象数量和模型单位。'
      ],
      en: [
        'Current document',
        'Run the command in file A and note the document ID, object count and model units.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '切换后复查',
        '在 B 文件再运行一次。即使两个窗口同名，也能对照编号和数量。'
      ],
      en: [
        'Recheck after switching',
        'Run it again in file B. The ID and object count help distinguish even identically named files.'
      ]
    }
  ],
  rsAxisLockStatus: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '检查按键',
        '在需要拾取下一点时试用方向键。然后运行状态命令查看最近的检测记录。'
      ],
      en: [
        'Test an arrow key',
        'Try an arrow while Rhino is asking for another point. Then run this command to inspect the last detection.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '核对方向基准',
        '检查轴锁是否开启。方向以世界坐标为准，旋转构造平面不会改变锁定方向。'
      ],
      en: [
        'Check the basis',
        'Check that locking is on. The axes follow world coordinates even when the construction plane is rotated.'
      ]
    }
  ],
  rsToolCN: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '左键',
        '在语言按钮上点左键。如果找不到按钮，直接在 Rhino 输入命令。'
      ],
      en: [
        'Left click',
        'Left-click the language button. If it is hidden, type the command in Rhino.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['中文工具列', '显示中文工具列。右键同一按钮可以切回英文。'],
      en: [
        'Chinese toolbar',
        'Show the Chinese toolbar. Right-click the same button to return to English.'
      ]
    }
  ],
  rsToolEN: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['右键', '在语言按钮上点右键，或输入 rsToolEN。'],
      en: ['Right click', 'Right-click the language button or enter rsToolEN.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['英文工具列', '显示英文工具列。左键同一按钮可以切回中文。'],
      en: [
        'English toolbar',
        'Show the English toolbar. Left-click the same button to return to Chinese.'
      ]
    }
  ],
  rsWalker: [
    {
      box: [35, 49, 39, 19],
      pin: [47, 61],
      zh: [
        '移动方式',
        '默认按住 Shift 配合 WASD 移动，用 Q、E 调高低。也能改为按住右键触发。'
      ],
      en: [
        'Movement',
        'Hold Shift and use WASD to move and Q/E to change height. You can switch the trigger to the right mouse button.'
      ]
    },
    {
      box: [36, 68, 51, 15],
      pin: [68, 77],
      zh: ['控制速度', '进入房间前先减速，穿过较长的街道再加速。'],
      en: ['Speed', 'Slow down in rooms and speed up on long streets.']
    },
    {
      box: [78, 39, 10, 11],
      pin: [83, 40],
      zh: ['结束漫游', '点退出或在活动视口按 Esc，恢复日常视口操作。'],
      en: [
        'Exit',
        'Click Exit or press Esc in the active view to restore normal navigation.'
      ]
    }
  ],
  rsLSystemTree: [
    {
      box: [2, 1, 94, 9],
      pin: [80.02, 5.5],
      zh: [
        '预设与生长方式',
        '先确定树冠大致形状。同一棵树从正面看很密，从侧面看可能很扁。'
      ],
      en: [
        'Preset and growth',
        'Start with a crown shape. A dense front view can conceal a very flat side view.'
      ]
    },
    {
      box: [2, 10, 94, 15],
      pin: [80.02, 17.5],
      zh: [
        '高度与分叉',
        '总高度先和周围建筑对齐。层数增加末梢数量，角度决定枝条张开多少。'
      ],
      en: [
        'Height and branching',
        'Match nearby buildings first. Levels add tips and the angle spreads the branches.'
      ]
    },
    {
      box: [2, 25, 94, 20],
      pin: [80.02, 35],
      zh: [
        '轮廓与空间感',
        '减小枝长衰减系数会缩短后续分枝。想让树冠更立体，试着增大空间展开。'
      ],
      en: [
        'Crown depth',
        'A smaller length factor shortens later branches. Increase spread to give the crown more depth.'
      ]
    },
    {
      box: [2, 45, 94, 15],
      pin: [80.02, 52.5],
      zh: [
        '枝干与随机种子',
        '根部直径控制主干，末端比例控制枝梢。记下种子方便复现。'
      ],
      en: [
        'Trunk and seed',
        'Set the root diameter and tip ratio. Record the seed to reproduce the shape.'
      ]
    },
    {
      box: [2, 60, 94, 12],
      pin: [80.02, 66],
      zh: [
        '输出',
        '先用中心线看骨架。需要实体感时改用网格或 SubD，网格精度只影响网格。'
      ],
      en: [
        'Output',
        'Check the skeleton with centerlines. Use mesh or SubD for volume. Density applies only to meshes.'
      ]
    },
    {
      box: [2, 77, 92, 17],
      pin: [32, 92],
      zh: [
        '换一棵或生成',
        '换一棵只改种子。满意后点生成，把预览写入当前图层。'
      ],
      en: [
        'Vary or generate',
        'Try another seed without changing dimensions. Generate adds the result to the current layer.'
      ]
    }
  ],
  rsIvy: [
    {
      box: [2, 4, 93, 7],
      pin: [79, 7],
      zh: ['生长预设', '选一个接近目标的预设，再根据墙面大小调整参数。'],
      en: [
        'Growth preset',
        'Start with a preset and adjust it to the wall size.'
      ]
    },
    {
      box: [2, 14, 92, 17],
      pin: [74, 22],
      zh: [
        '长度与贴面',
        '起点找不到墙面时检查搜索距离。跨缝距离决定能否跨过相邻面的空隙。'
      ],
      en: [
        'Reach and gaps',
        'Check the search distance if the start misses the wall. Gap distance limits jumps between surfaces.'
      ]
    },
    {
      box: [2, 31, 92, 9],
      pin: [42, 35],
      zh: ['向上趋势', '想让藤条更接近垂直生长，调高向上趋势，降低随机程度。'],
      en: [
        'Upward bias',
        'For more vertical growth, raise the upward bias and reduce randomness.'
      ]
    },
    {
      box: [2, 40, 92, 12],
      pin: [77, 46],
      zh: ['分枝', '间距决定多久尝试分枝，概率决定尝试有多容易成功。'],
      en: [
        'Branching',
        'Spacing controls how often branching is attempted. Probability controls how often it succeeds.'
      ]
    },
    {
      box: [2, 52, 92, 19],
      pin: [36, 67],
      zh: ['换一种', '用不同种子找合适的疏密和走向，保留满意的种子值。'],
      en: [
        'Variations',
        'Explore other patterns and keep the seed of a suitable one.'
      ]
    }
  ],
  rsIvyStem: [
    {
      box: [2, 14, 92, 9],
      pin: [67, 18],
      zh: ['粗细', '先按墙面尺度定根部直径，再用末端比例把枝梢收细。'],
      en: [
        'Taper',
        'Size the root to the wall and lower the tip ratio for finer ends.'
      ]
    },
    {
      box: [2, 23, 92, 5],
      pin: [39, 25],
      zh: ['贴面间隙', '从侧面看藤条和墙的位置，必要时增大间隙。'],
      en: [
        'Clearance',
        'Inspect the stems from the side and increase clearance if necessary.'
      ]
    },
    {
      box: [2, 28, 92, 12],
      pin: [75, 34],
      zh: ['输出形式', '只要路径就选中心线。要表现粗细可选网格或 SubD。'],
      en: [
        'Geometry',
        'Choose centerlines for paths, or mesh or SubD for stems with thickness.'
      ]
    },
    {
      box: [2, 48, 65, 8],
      pin: [31, 52],
      zh: ['保留中心线', '生成有厚度的藤条时，同时留下后续可编辑的路径。'],
      en: ['Keep centerlines', 'Keep editable paths alongside the stems.']
    }
  ],
  rsIvyLeaf: [
    {
      box: [2, 13, 63, 6],
      pin: [29, 16],
      zh: ['生成叶片', '要出叶片，先把藤条输出切到网格或 SubD。'],
      en: [
        'Enable leaves',
        'Choose mesh or SubD stems first. Centerline output omits leaves.'
      ]
    },
    {
      box: [2, 19, 92, 9],
      pin: [73, 23],
      zh: ['大小与间距', '长度决定单片大小，间距越小，藤条上排得越密。'],
      en: [
        'Size and spacing',
        'Length controls leaf size. Shorter intervals place leaves closer together.'
      ]
    },
    {
      box: [2, 87.7, 92, 5.4],
      pin: [29, 90.4],
      zh: ['完成生成', '检查预览后点生成。叶片单独输出为网格，攀爬面仍保留。'],
      en: [
        'Generate',
        'Check the preview and generate. Leaves are separate meshes and the support remains.'
      ]
    }
  ],
  rsThreeBody: [
    {
      box: [2, 2, 94, 8],
      pin: [80.02, 6],
      zh: ['初始预设', '先用 8 字形观察。切换预设会暂停并重置模拟。'],
      en: [
        'Preset',
        'Start with the figure eight. Changing presets pauses and resets the simulation.'
      ]
    },
    {
      box: [2, 13, 94, 17],
      pin: [80.02, 21.5],
      zh: ['三个质量', '一次只改一个质量，更容易看出轨迹怎么偏离原来的形状。'],
      en: [
        'Three masses',
        'Change one mass at a time to see how each path departs from the original.'
      ]
    },
    {
      box: [2, 30, 94, 11],
      pin: [80.02, 35.5],
      zh: ['引力和时间步', 'G 改变引力大小，dt 是一次计算推进的模拟时间。'],
      en: [
        'Gravity and step',
        'G changes attraction. The time step is the simulated time covered by one step.'
      ]
    },
    {
      box: [2, 41, 94, 15],
      pin: [80.02, 48.5],
      zh: ['初始条件', '调初速度倍率或 Z 轴扰动后，点重置再启动。'],
      en: [
        'Initial conditions',
        'Reset and start again after changing initial velocity or Z perturbation.'
      ]
    },
    {
      box: [2, 81.5, 93, 5.6],
      pin: [29, 84.3],
      zh: [
        '启动与重置',
        '暂停可以检查某个瞬间。重置会清掉旧轨迹，先保存需要的部分。'
      ],
      en: [
        'Run and reset',
        'Pause to inspect a moment. Bake any trails you need before resetting.'
      ]
    }
  ],
  rsThreeBodyDisplay: [
    {
      box: [2, 13, 94, 12],
      pin: [80.02, 19],
      zh: ['显示比例', '放大显示或调整球体大小，让轨迹在视口中看得清。'],
      en: [
        'Display size',
        'Adjust scale and radius so the paths remain easy to see.'
      ]
    },
    {
      box: [2, 25, 94, 11],
      pin: [80.02, 30.5],
      zh: [
        '步数与轨迹长度',
        '每帧步数越多，动画推进越快。缩短轨迹会立即丢弃更早的点。'
      ],
      en: [
        'Steps and trail length',
        'More steps per frame advance the motion faster. Shortening a trail discards older points immediately.'
      ]
    },
    {
      box: [2, 36, 76, 9],
      pin: [38, 40.5],
      zh: [
        '记录轨迹',
        '开启记录才能积累轨迹点。速度方向用来判断下一刻朝哪里走。'
      ],
      en: [
        'Record trails',
        'Enable recording to collect trail points. Velocity arrows show the current direction.'
      ]
    },
    {
      box: [2, 87.5, 47, 5.6],
      pin: [27, 90.3],
      zh: ['Bake 轨迹', '点这里才把当前轨迹写成 Rhino 曲线。'],
      en: ['Bake trails', 'Bake the current paths into Rhino curves.']
    }
  ],
  rsFpsGame: [
    {
      box: [4, 31, 62, 16],
      pin: [52, 38],
      zh: ['游戏时长', '先用默认 30 秒试一轮。'],
      en: ['Duration', 'Try the default 30 seconds first.']
    },
    {
      box: [4, 47, 59, 15],
      pin: [32, 53],
      zh: ['鼠标灵敏度', '转向容易越过目标时降低灵敏度。'],
      en: [
        'Sensitivity',
        'Reduce sensitivity if you keep overshooting the target.'
      ]
    },
    {
      box: [55, 62, 34, 16],
      pin: [64, 70],
      zh: ['开始游戏', '鼠标接管视角。要中途退出，按 Esc、点右键或退出按钮。'],
      en: [
        'Start',
        'The mouse takes over the view. Press Esc, right-click or use Exit to stop.'
      ]
    }
  ],
  rsCreateDynamicComponentSamples: [
    {
      box: [2, 8, 92, 8],
      pin: [26, 12],
      zh: ['开关门', '在双开门教学样例里点击开关门，观察两扇门和把手联动。'],
      en: [
        'Open and close',
        'Toggle the teaching door and watch both leaves and handles move together.'
      ]
    },
    {
      box: [2, 16, 42, 24],
      pin: [34, 28],
      zh: ['修改宽高', '改门总宽和门总高，观察门框宽度是否保持不变。'],
      en: [
        'Resize',
        'Change overall width and height and check that the frame width stays fixed.'
      ]
    },
    {
      box: [2, 40, 44, 10],
      pin: [34, 45],
      zh: [
        '检查计算值',
        '输入开启角度。改变门宽后，对照下方自动算出的单扇宽。'
      ],
      en: [
        'Calculated values',
        'Set an opening angle. Change the width and check the calculated leaf width.'
      ]
    },
    {
      box: [2, 50, 94, 22],
      pin: [80.02, 61],
      zh: [
        '读组件说明',
        '这里解释两扇门为什么能反向转动。想继续研究公式，切到组件编辑器。'
      ],
      en: [
        'Read the notes',
        'Read how the leaves rotate in opposite directions. Open the editor to inspect formulas.'
      ]
    }
  ]
}
