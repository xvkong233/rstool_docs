import type { Region } from './studioRegions'
export const utilityTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsHotboxSettings: [
    { key: 'rsHotboxSettings', zh: '通用', en: 'General' },
    {
      key: 'rsHotboxSettingsLayout',
      zh: '布局与命令',
      en: 'Layouts and commands'
    }
  ],
  rsProfileDirector: [
    { key: 'rsProfileDirector', zh: '截面', en: 'Profile' },
    { key: 'rsProfileDirectorParts', zh: '组件', en: 'Components' },
    { key: 'rsProfileDirectorSpan', zh: '跨件', en: 'Spans' }
  ]
}
export const utilityRegions: Record<string, Region[]> = {
  rsToolStart: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['恢复工具列', '工具列关掉时，在 Rhino 命令行输入 rsToolStart。'],
      en: [
        'Reopen the toolbar',
        'Run rsToolStart from the Rhino command line if the toolbar was closed.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['确认分组', '查看工具列组。要换语言请使用 rsToolCN 或 rsToolEN。'],
      en: [
        'Check the group',
        'Look for the toolbar group. Change its language with rsToolCN or rsToolEN.'
      ]
    }
  ],
  rsHelp: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['打开文档', '不用选择物体，直接执行命令。'],
      en: ['Open documentation', 'Run the command without selecting geometry.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['按名称找工具', '在手册里搜索命令名，或按 rsMenu 分类浏览。'],
      en: [
        'Find a tool',
        'Search by command name or browse categories from rsMenu.'
      ]
    }
  ],
  rsPasteExcel: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['复制单元格', '示例包含三行两列。从 Excel 直接复制所需区域。'],
      en: [
        'Copy cells',
        'Copy the three rows and two columns directly from Excel.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['左上角定位', '橙点代表插入点，确定位置前可调行高、列宽和字高。'],
      en: [
        'Top left corner',
        'Orange marks insertion. Tune row, column and text sizes before placing.'
      ]
    }
  ],
  rsSuExport: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '整理源物体',
        '普通物体先分别成块。检查曲面显示精度，它会影响导出的渲染网格。'
      ],
      en: [
        'Prepare objects',
        'Ordinary objects become individual blocks. Check display mesh quality before exporting.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '按图层组织',
        '虚线是外层组件，同一图层放在一起，进 SketchUp 后方便整组隐藏。'
      ],
      en: [
        'Group by layer',
        'Dashes show outer components by layer, convenient for hiding a whole group in SketchUp.'
      ]
    }
  ],
  rsSendToSU: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['发送选择', '先装好配套扩展，选本次要传的部分。'],
      en: [
        'Send selection',
        'Install the companion extension and select the required objects.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['检查组件', '在接收端检查同层的外层组件与内部实例。'],
      en: [
        'Inspect components',
        'Check the outer components by layer and the instances inside them.'
      ]
    }
  ],
  rsSendToMax: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['准备网格', '先确认模型比例，选择要追加的内容。'],
      en: [
        'Prepare geometry',
        'Check model scale and choose the objects to append.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['核对接收', '检查目标场景和尺寸，重复发送会再追加一批。'],
      en: [
        'Check destination',
        'Verify the scene and scale. Sending twice appends another batch.'
      ]
    }
  ],
  rsSendToCAD: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '先核对单位',
        '确认 Rhino 文件单位与 CAD 图纸设置，先用已知长度测试。'
      ],
      en: ['Units', 'Check Rhino and CAD units. Start with a known dimension.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['确认目标图纸', '按批次和图纸名核对接收，等待时保持该图活动。'],
      en: [
        'Destination drawing',
        'Match the batch and drawing name. Keep that drawing active until received.'
      ]
    }
  ],
  rsSectionBoxToggle: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '正在剖切',
        '橙色框表示启用。选择中只要有启用的盒子，就会统一关闭。'
      ],
      en: [
        'Clipping on',
        'Orange indicates active clipping. Any enabled box in the selection turns the set off.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['恢复完整视图', '关闭后盒子仍在，全部已关闭时再运行就能一起启用。'],
      en: [
        'Full view',
        'The boxes remain. Run again with all selected boxes off to enable them.'
      ]
    }
  ],
  rsCopy: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['记录基点', '橙色点是要对齐的角。复制时把它当作参考点。'],
      en: [
        'Source point',
        'Pick the orange corner as the reference point for copying.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['到目标文件', '切到另一份文件，用 rsPaste 指定对应角的位置。'],
      en: [
        'Destination',
        'Switch documents and use rsPaste to place the matching corner.'
      ]
    }
  ],
  rsPaste: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['先复制', '用 rsCopy 在原图选对象和参考点。'],
      en: ['Prepare', 'Choose objects and a reference with rsCopy.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['指定落点', '点目标位置时，橙色参考点和它重合。'],
      en: [
        'Place',
        'The orange reference aligns with the destination you pick.'
      ]
    }
  ],
  RsAutoEnglish: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['命令输入', '启用后在 Rhino 命令行输入英文命令。'],
      en: [
        'Command input',
        'Use English commands at the Rhino prompt when enabled.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['文字输入', '打开输入框切换后，文本编辑时恢复之前的输入法。'],
      en: [
        'Text input',
        'Enable editor switching to restore the previous input method in text fields.'
      ]
    }
  ],
  rsToolLocation: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['找到插件位置', '在 Rhino 运行命令定位正在使用的插件目录。'],
      en: [
        'Locate plug-in',
        'Run in Rhino to locate the active plug-in folder.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '查找配套文件',
        '例如安装 SketchUp 扩展时，在安装包中找对应的 RBZ。'
      ],
      en: [
        'Find companion files',
        'For example, locate the packaged RBZ for SketchUp.'
      ]
    }
  ],
  rsFilterHeavyObjects: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['按负担排序', '条形长短示意估算权重，命令行最多列出前 20 项。'],
      en: [
        'Rank entries',
        'Bars represent estimated complexity. The command line lists up to 20 entries.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['只留前几项', '示例取前两项，其余可编辑物体隐藏。Undo 可撤回。'],
      en: [
        'Keep the top entries',
        'Keeping two hides the other editable objects. Undo restores the change.'
      ]
    }
  ],
  rsEngCommandSearch: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['输入关键词', '试着输入 wall 或墙，查看匹配的命令。'],
      en: ['Enter keywords', 'Try wall to see matching commands.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['按序号运行', '示意列表从 1 开始，执行时用实际结果旁的序号。'],
      en: [
        'Run by number',
        'Interactive numbers start at 1. Use the number beside the actual match.'
      ]
    }
  ],
  rsKeyCast: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['显示按键', '开启后按下的组合键会出现在浮层中。'],
      en: ['Show shortcuts', 'Pressed shortcuts appear in an overlay.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['临时暂停', 'Ctrl + Alt + P 暂停或恢复。再次执行命令结束显示。'],
      en: [
        'Pause',
        'Ctrl + Alt + P pauses or resumes. Run the command again to end display.'
      ]
    }
  ],
  rsSettingsTransfer: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['来源电脑', '在原电脑导出设置包，默认不带凭据。'],
      en: [
        'Source computer',
        'Export settings from the original computer. Credentials are excluded by default.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '目标电脑',
        '使用同一主版本导入。保存工作并退出全部 Rhino 后等待设置生效。'
      ],
      en: [
        'Target computer',
        'Import into the same Rhino major version. Save work and exit all Rhino instances to apply.'
      ]
    }
  ],
  rsAxisLock: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['方向键', '有基点后按右、左、上锁定 X、Y、Z。下键解除。'],
      en: [
        'Arrow keys',
        'After a base point use Right, Left and Up for X, Y and Z. Down releases.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['世界坐标', '橙点示意基点。锁定后沿对应世界轴指定下一点。'],
      en: [
        'World coordinates',
        'Orange marks the base. Place the next point along a world axis.'
      ]
    }
  ],
  rsAxisLockBasis: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['使用条件', '先开启轴向锁定，再在有基点的取点阶段按方向键。'],
      en: [
        'When it applies',
        'Enable axis lock and use arrow keys after picking a base point.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '基准',
        '当前只使用世界 XYZ。旋转工作平面不会改变这些键对应的方向。'
      ],
      en: [
        'Basis',
        'Uses world XYZ. Rotating the construction plane does not change these directions.'
      ]
    }
  ],
  rsProfileDirectorAddProfile: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['封闭轮廓', '用一条共面闭合曲线表示截面，橙点示意定位基点。'],
      en: [
        'Closed profile',
        'Use a closed planar curve. Orange marks the base point.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['命名入库', '给截面取便于搜索的名称，之后可沿不同路径复用。'],
      en: [
        'Save and reuse',
        'Name the profile so you can find it again for another path.'
      ]
    }
  ],
  rsCadXref: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['范围线', '橙色多段线圈出底图里需要的两列建筑，边界必须闭合共面。'],
      en: [
        'Clipping outline',
        'The orange polyline selects two building columns. Use a closed planar outline.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['链接底图', '加载范围内的图形。外部文件更新后需手动刷新。'],
      en: [
        'Linked background',
        'Load the geometry within the outline. Refresh manually after source edits.'
      ]
    }
  ],
  rsSectionBox: [
    {
      box: [2, 1, 95, 11],
      pin: [31, 6.5],
      zh: [
        '启用与模式',
        '这是选中盒子后的属性面板。看局部选保留盒内，要挖开一角时选挖除盒内。'
      ],
      en: [
        'Mode',
        'These properties appear after selecting the box. Keep a region or remove its interior.'
      ]
    },
    {
      box: [2, 12, 95, 6],
      pin: [77, 15],
      zh: ['目标', '确定哪些对象参与剖切。需要保留完整的构件可用排除对象。'],
      en: [
        'Scope',
        'Choose affected objects or exclude elements that should remain intact.'
      ]
    },
    {
      box: [2, 19, 95, 20],
      pin: [34, 29],
      zh: ['尺寸', '示例宽 10、进深 8、高 4 米。修改尺寸时以盒中心调整。'],
      en: [
        'Size',
        'The sample box measures 10 by 8 by 4 metres. Resizing uses its centre.'
      ]
    },
    {
      box: [2, 40, 95, 15],
      pin: [73, 47.5],
      zh: ['对象和切面', '切换范围后按需重选目标。检查切面是否需要填充。'],
      en: [
        'Targets and caps',
        'Reselect targets after changing the scope if needed. Review cut face fill.'
      ]
    },
    {
      box: [2, 58, 95, 14],
      pin: [25, 65],
      zh: ['应用', '点应用修改后回到视口核对开口与切面位置。'],
      en: [
        'Apply',
        'Apply edits and check the opening and cut location in the viewport.'
      ]
    }
  ],
  rsClean: [
    {
      box: [2, 1, 95, 29],
      pin: [30, 14],
      zh: [
        '未使用资源',
        '勾选未使用的材质、空图层或块定义。若还要复用某类资源，就先取消勾选。'
      ],
      en: [
        'Unused resources',
        'Check unused materials, empty layers or blocks. Uncheck types you plan to reuse.'
      ]
    },
    {
      box: [2, 17, 95, 22],
      pin: [73, 29],
      zh: ['同名资源', '同名材质还会比较内容。同名块定义的检查项只做检测。'],
      en: [
        'Duplicates',
        'Materials with matching names are checked for matching content. The duplicate block check only reports.'
      ]
    },
    {
      box: [2, 40, 95, 51],
      pin: [48, 65.5],
      zh: ['清单', '分析后查看哪些会删、哪些会合并、哪些被跳过。'],
      en: [
        'Report',
        'After analysis review deletions, merges and skipped items.'
      ]
    },
    {
      box: [2, 83.8, 95, 7.2],
      pin: [21, 87.4],
      zh: ['先分析再清理', '更改选项或模型后重新分析，确认清单后再执行清理。'],
      en: [
        'Analyse then clean',
        'Repeat the analysis after edits. Confirm the list before cleanup.'
      ]
    }
  ],
  rsWeChatSend: [
    {
      box: [2, 1, 93, 13],
      pin: [22, 7.5],
      zh: ['当前计划', '先看有无正在等待的提醒。'],
      en: ['Current schedule', 'Check for a pending reminder.']
    },
    {
      box: [2, 15, 94, 26],
      pin: [73, 28],
      zh: [
        '日期与时间',
        '按电脑的本地时间填写，核对倒计时，尤其注意是否跨天。'
      ],
      en: [
        'Local time',
        'Use local date and time. Check the countdown, especially across midnight.'
      ]
    },
    {
      box: [2, 42, 94, 23],
      pin: [28, 53.5],
      zh: ['打开微信', '可选到时打开微信。收件人和内容仍需自己检查并发送。'],
      en: [
        'Open WeChat',
        'Optionally open WeChat at the deadline. Check the recipient and send manually.'
      ]
    },
    {
      box: [2, 77.1, 95, 10.2],
      pin: [39, 82.2],
      zh: ['计划控制', '设好后保持 Rhino 运行。需要撤销时再打开并取消计划。'],
      en: [
        'Schedule controls',
        'Keep Rhino open. Reopen the form to cancel a pending reminder.'
      ]
    }
  ],
  rsScreenPin: [
    {
      box: [2, 4, 47, 26],
      pin: [34, 17],
      zh: ['截屏', '拖出参考图的范围，截好后将浮窗拖到模型旁。'],
      en: [
        'Capture',
        'Drag a region and move the floating image beside the model.'
      ]
    },
    {
      box: [2, 31, 92, 21],
      pin: [17, 41.5],
      zh: ['自动隐藏', '截取 Rhino 后面的窗口时，勾选自动隐藏 Rhino。'],
      en: ['Hide Rhino', 'Enable this to capture a window behind Rhino.']
    },
    {
      box: [51, 4, 47, 26],
      pin: [82, 17],
      zh: [
        '关闭全部',
        '结束对照时关闭所有悬浮图片。单张图的更多操作在右键菜单。'
      ],
      en: [
        'Close all',
        'Close all pinned images after review. Right-click a single pin for other actions.'
      ]
    }
  ],
  rsScreenGif: [
    {
      box: [2, 1, 96, 20],
      pin: [64, 11],
      zh: ['帧率和宽度', '讲操作时可先试 15 FPS 和 1280 像素宽度上限。'],
      en: [
        'FPS and width',
        'Try 15 FPS and a 1280 px width limit for a short demonstration.'
      ]
    },
    {
      box: [2, 20, 65, 13],
      pin: [21, 26.5],
      zh: ['光标', '示范菜单操作时保留鼠标光标，便于跟随点击。'],
      en: [
        'Pointer',
        'Include the pointer to make menu clicks easier to follow.'
      ]
    },
    {
      box: [2, 34, 79, 24],
      pin: [41, 46],
      zh: ['区域和录制', '在同一块屏幕上框选范围，再点开始录制。先收起通知。'],
      en: [
        'Area and recording',
        'Select a region on one display, hide notifications and start recording.'
      ]
    },
    {
      box: [2, 70, 94, 23],
      pin: [69, 81.5],
      zh: ['时间提示', '留出倒计时准备操作，留意最长录制时长。'],
      en: ['Timing', 'Use the countdown to prepare. Watch the recording limit.']
    }
  ],
  rsKeyCastSettings: [
    {
      box: [2, 2, 96, 22],
      pin: [29, 13],
      zh: [
        '文字和背景',
        '让文字与背景有反差，用另一种颜色区分 Ctrl、Alt 等修饰键。'
      ],
      en: [
        'Contrast',
        'Contrast text against the background and distinguish modifiers with another colour.'
      ]
    },
    {
      box: [2, 24, 96, 16],
      pin: [74, 32],
      zh: [
        '透明度和停留',
        '不想挡住建模区域时调透明度。按键消失太快就延长停留。'
      ],
      en: [
        'Opacity and duration',
        'Adjust opacity to keep geometry visible. Increase duration if keys disappear too soon.'
      ]
    },
    {
      box: [2, 40, 96, 13],
      pin: [32, 46.5],
      zh: ['位置', '图中为底部居中。录课时避开命令行和操作面板。'],
      en: [
        'Placement',
        'Bottom centre is shown. Avoid covering command prompts or controls.'
      ]
    },
    {
      box: [2, 55, 78, 13],
      pin: [54, 61.5],
      zh: ['应用', '用应用试效果，确认后保存。按键显示开关用 rsKeyCast。'],
      en: [
        'Apply',
        'Apply and check the appearance. Use rsKeyCast to toggle the overlay.'
      ]
    }
  ],
  rsHotbox: [
    {
      box: [23, 12, 51, 56],
      pin: [37, 28],
      zh: ['主环', '围绕鼠标选择方向。图中高亮的是网格子环。'],
      en: [
        'Main ring',
        'Choose a direction around the pointer. The mesh subring is highlighted here.'
      ]
    },
    {
      box: [39, 24, 22, 25],
      pin: [51, 43],
      zh: ['中心', '中心用于切换方案。显示名称和菜单布局取决于当前设置。'],
      en: [
        'Centre',
        'Switch schemes here. Names and layout depend on the active settings.'
      ]
    },
    {
      box: [3, 70, 94, 14],
      pin: [76, 77],
      zh: ['子项', '指向子环后选择具体命令。下方提示列出当前可用按键。'],
      en: [
        'Subcommands',
        'Point at a subring to choose a command. Read the keyboard hints below it.'
      ]
    }
  ],
  rsHotboxSettings: [
    {
      box: [1, 5, 43, 10],
      pin: [11, 10],
      zh: ['监听状态', '需要快捷键时先勾选启用。图中监听处于关闭状态。'],
      en: [
        'Listener',
        'Enable the listener for shortcut activation. It is off in this example.'
      ]
    },
    {
      box: [2, 15, 26, 9],
      pin: [23, 19.5],
      zh: [
        '触发方式',
        '先看这里选的是轻点还是按住。录入按键后再试，避免和常用快捷键冲突。'
      ],
      en: [
        'Trigger',
        'Check tap versus hold and record the key. Avoid conflicting shortcuts.'
      ]
    },
    {
      box: [2, 24, 24, 11],
      pin: [12, 29.5],
      zh: ['时间和外观', '长按阈值和轻点上限分别对应不同触发方式。'],
      en: [
        'Timing and theme',
        'Hold threshold and tap limit apply to different activation modes.'
      ]
    },
    {
      box: [85, 90.5, 14, 4.2],
      pin: [88, 92.6],
      zh: ['应用', '保存后把焦点移回 Rhino 视口，再测试快捷键。'],
      en: ['Apply', 'Save and return focus to the Rhino viewport to test.']
    }
  ],
  rsHotboxSettingsLayout: [
    {
      box: [1, 5, 13, 87],
      pin: [7, 27],
      zh: ['方案', '复制现有方案再修改，避免打乱常用布局。'],
      en: [
        'Scheme',
        'Duplicate a scheme before editing to preserve your existing layout.'
      ]
    },
    {
      box: [15, 10, 41, 22],
      pin: [36, 21],
      zh: ['主方向', '先在八个方向里选位置，再改内容。双击子菜单进入下一层。'],
      en: [
        'Direction',
        'Pick one of eight slots. Double-click a submenu to enter it.'
      ]
    },
    {
      box: [15, 33, 41, 27],
      pin: [24, 46.5],
      zh: ['子项', '调整子命令顺序，优先放常用功能。'],
      en: ['Subitems', 'Reorder commands so frequent ones come first.']
    },
    {
      box: [15, 60, 41, 32],
      pin: [45, 76],
      zh: ['编辑', '调整类型、标签和宏。检查是否需要中断当前 Rhino 命令。'],
      en: [
        'Edit',
        'Set type, label and macro. Check whether to interrupt the active Rhino command.'
      ]
    },
    {
      box: [57, 6, 42, 87],
      pin: [81, 35],
      zh: ['命令库', '搜索命令，再分配到当前槽位。点应用后生效。'],
      en: [
        'Command library',
        'Search and assign a command to the selected slot, then apply.'
      ]
    }
  ],
  rsProfileDirector: [
    {
      box: [2, 1, 94, 30],
      pin: [44, 19],
      zh: [
        '从 Rhino 打开样式库',
        '先运行 rsProfileDirector，点上方「打开样式库」，再到客户端使用整套样式。'
      ],
      en: [
        'Open styles from Rhino',
        'Run rsProfileDirector and open the style library above before using a complete style in the client.'
      ]
    },
    {
      box: [2, 34, 49, 34],
      pin: [24, 51],
      zh: ['截面清单', '同一路径可添加多个截面。先点列表里要改的那一项。'],
      en: [
        'Profiles',
        'Add multiple profiles to one path and select an entry to edit.'
      ]
    },
    {
      box: [51, 39, 44, 25],
      pin: [82, 51.5],
      zh: ['库与定位', '右侧库只换单个截面。检查定位点、旋转和镜像方向。'],
      en: [
        'Library and anchor',
        'This library changes one profile. Check its anchor, rotation and mirroring.'
      ]
    },
    {
      box: [51, 64, 44, 27],
      pin: [63, 77.5],
      zh: [
        '尺寸与偏移',
        '用宽高控制截面，用延伸和偏移调收头。向下滚动查看其余参数。'
      ],
      en: [
        'Size and offsets',
        'Use width and height for the profile. Adjust extensions and offsets at the ends. Scroll for more.'
      ]
    },
    {
      box: [28, 89.8, 42, 4.4],
      pin: [48, 92],
      zh: ['预览与生成', '检查起终点和转角后生成。'],
      en: [
        'Preview and generate',
        'Inspect both ends and corners before generating.'
      ]
    }
  ],
  rsProfileDirectorParts: [
    {
      box: [2, 34, 45, 35],
      pin: [26, 51.5],
      zh: ['组件列表', '立柱等重复物体在这里管理，可添加或复制条目。'],
      en: [
        'Components',
        'Add or duplicate recurring objects such as posts here.'
      ]
    },
    {
      box: [45, 39, 49, 19],
      pin: [72, 48.5],
      zh: ['组件库', '点库选择单个组件，再查看放置方式。'],
      en: [
        'Library',
        'Pick a component from the library and check its placement method.'
      ]
    },
    {
      box: [45, 58, 49, 20],
      pin: [54, 68],
      zh: ['转角', '路径有折角时检查转角避让和最小间距。'],
      en: [
        'Corners',
        'Check corner avoidance and minimum clearance on bent paths.'
      ]
    },
    {
      box: [45, 78, 49, 14],
      pin: [78, 85],
      zh: ['定位和尺寸', '先确认插入点，再调宽度、长度与高度。'],
      en: [
        'Anchor and size',
        'Check insertion before adjusting width, length and height.'
      ]
    }
  ],
  rsProfileDirectorSpan: [
    {
      box: [2, 34, 44, 34],
      pin: [22, 51],
      zh: ['跨件列表', '选中要改的跨件，分开设置不同条目。'],
      en: ['Spans', 'Select and edit each span entry separately.']
    },
    {
      box: [45, 38, 49, 23],
      pin: [76, 49.5],
      zh: ['类型与库', '先选类型，再到对应的库选素材并检查定位点。'],
      en: [
        'Type and library',
        'Choose a type, pick a matching asset and check its anchor.'
      ]
    },
    {
      box: [45, 61, 49, 18],
      pin: [54, 70],
      zh: [
        '沿线分布',
        '选择分布方式和起算方向。固定间距时填写相邻跨件的间隔。'
      ],
      en: [
        'Distribution',
        'Choose distribution and starting direction. Enter spacing for fixed intervals.'
      ]
    },
    {
      box: [45, 79, 49, 13],
      pin: [77, 85.5],
      zh: ['跨数', '用每几跨放置和起始跨控制节奏。预览时核对第一处落点。'],
      en: [
        'Frequency',
        'Set the starting span and repeat interval. Check the first placement in preview.'
      ]
    }
  ]
}
