import type { Region } from './studioRegions'
export const drawingTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsSectionPositionPanel: [
    { key: 'rsSectionPositionPanel', zh: '管理剖切', en: 'Manage' },
    { key: 'rsSectionPositionPanelSource', zh: '新增剖切', en: 'Add section' }
  ]
}
export const drawingRegions: Record<string, Region[]> = {
  rsPointDim: [
    {
      box: [3, 2, 94, 25],
      pin: [59, 14.5],
      zh: [
        '方向与样式',
        '斜墙要量实际斜长，选「对齐」。只想看它在平面上占多宽，选「水平」。'
      ],
      en: [
        'Direction and style',
        'Use Aligned for a sloping wall’s true length or Horizontal for its horizontal span.'
      ]
    },
    {
      box: [3, 28, 60, 10],
      pin: [51, 33],
      zh: [
        '逐点标注',
        '先点两处轴线，再点尺寸线放在哪里。之后只需继续点轴线。'
      ],
      en: [
        'Dimension a chain',
        'Pick two grid lines and place the dimension line. Keep picking further grid lines.'
      ]
    },
    {
      box: [3, 40, 60, 10],
      pin: [26, 45],
      zh: ['合并标注', '选相邻的尺寸段，把一串小尺寸合成总尺寸。'],
      en: [
        'Merge',
        'Pick adjacent dimensions to replace several spans with an overall dimension.'
      ]
    },
    {
      box: [3, 52, 60, 11],
      pin: [53, 57.5],
      zh: ['拆分标注', '在已有尺寸的两端之间点出分段位置，例如新加的柱轴线。'],
      en: [
        'Split',
        'Pick internal division points on a dimension, such as a new column grid.'
      ]
    }
  ],
  rsExportLayoutToDwg: [
    {
      box: [2, 6, 96, 25],
      pin: [60, 18.5],
      zh: [
        '勾选图纸',
        '示例只勾选 A-01。想先试一张，点「清空」后再勾需要的页。'
      ],
      en: [
        'Choose sheets',
        'Only A-01 is checked here. Clear the list and check one sheet for a test export.'
      ]
    },
    {
      box: [2, 32, 96, 6],
      pin: [86, 35],
      zh: ['导出目录', '浏览到一个空目录，方便核对页数和文件名。'],
      en: [
        'Destination',
        'Choose an empty folder to make file names and sheet counts easy to check.'
      ]
    },
    {
      box: [2, 38, 44, 5],
      pin: [15, 40.5],
      zh: [
        '矢量精度',
        '先保留 1200 DPI。这个数值控制曲线等内容的输出精度，不改变纸张尺寸。'
      ],
      en: [
        'Vector precision',
        'Start with 1200 DPI. It affects vector detail without resizing the sheet.'
      ]
    },
    {
      box: [2, 43, 96, 12],
      pin: [56, 49],
      zh: ['同名文件', '默认自动编号。确认可以替换原 DWG 后再勾选覆盖。'],
      en: [
        'Name conflicts',
        'Conflicting names receive a number by default. Enable overwrite only if existing files can be replaced.'
      ]
    },
    {
      box: [60, 86.7, 22, 6],
      pin: [70, 89.7],
      zh: ['导出 DWG', '每张布局单独输出。打开文件后到模型空间检查整张图纸。'],
      en: [
        'Export DWG',
        'Each layout becomes a separate file. Inspect the sheet in model space.'
      ]
    }
  ],
  rsHatchPlanarSurfaces: [
    {
      box: [5, 10, 39, 80],
      pin: [13, 27],
      zh: ['平面与洞口', '蓝色区域代表要转换的平面。中间的白色方孔是内边界。'],
      en: [
        'Face and hole',
        'The blue area is the planar face. The white opening is an inner loop.'
      ]
    },
    {
      box: [56, 10, 39, 80],
      pin: [86, 72],
      zh: [
        '实心填充',
        '内环仍然留空。需要同时保留底面时，在确认前关闭「删除原始面」。'
      ],
      en: [
        'Solid hatch',
        'The opening stays clear. Disable source deletion before confirming to keep the original as well.'
      ]
    }
  ],
  rsWipeout: [
    {
      box: [5, 9, 39, 83],
      pin: [12, 28],
      zh: ['线稿与文字', '底图穿过文字时，先画一圈比文字稍大的闭合边界。'],
      en: [
        'Text over linework',
        'Draw a closed boundary a little larger than the label where lines interfere.'
      ]
    },
    {
      box: [63, 29, 26, 40],
      pin: [83, 34],
      zh: ['遮罩范围', '把遮罩夹在文字和底图之间。虚线示意编辑时可见的边界。'],
      en: [
        'Mask extent',
        'Stack the mask between the label and the drawing. The dashed line represents its editing frame.'
      ]
    }
  ],
  rsSectionPositionPanel: [
    {
      box: [2, 13, 93, 54],
      pin: [41, 29],
      zh: [
        '剖面列表',
        '示例中 A-01 左侧的圆点表示它在当前视口生效。双击另一行即可切换。'
      ],
      en: [
        'Section list',
        'The dot beside A-01 marks the current viewport’s active section. Double-click another row to switch.'
      ]
    },
    {
      box: [2, 67, 54, 8],
      pin: [11, 71],
      zh: [
        '新增与管理',
        '新增时可绘制剖切线或转换已有的垂直剖切平面。改编号和删除前先选行。'
      ],
      en: [
        'Create and manage',
        'Draw a section or convert a vertical clipping plane. Select a row before renumbering or deleting.'
      ]
    },
    {
      box: [2, 75, 36, 7],
      pin: [29, 78.5],
      zh: [
        '激活与翻转',
        '激活后在视口移动剖切线。保留了错误的一侧时，翻转观察方向。'
      ],
      en: [
        'Activate and flip',
        'Move the active line in the viewport. Flip the viewing direction if the wrong side remains visible.'
      ]
    },
    {
      box: [2, 81.7, 96, 8.2],
      pin: [69, 85.8],
      zh: ['关闭当前剖切', '恢复当前视口的完整显示，剖面仍留在列表里。'],
      en: [
        'Turn off clipping',
        'Restore the full viewport while keeping the section in the list.'
      ]
    }
  ],
  rsSectionPositionPanelSource: [
    {
      box: [2, 27, 77, 18],
      pin: [67, 36],
      zh: [
        '绘制建筑剖切线',
        '沿要剖到的房间依次点取折点，可以绕开不想剖到的柱子。'
      ],
      en: [
        'Draw a section',
        'Add jogs to cut through the desired rooms while avoiding columns.'
      ]
    },
    {
      box: [2, 47, 77, 18],
      pin: [30, 56],
      zh: [
        '转换已有平面',
        '已有垂直 ClippingPlane 时，从这里选它作为剖切来源。'
      ],
      en: [
        'Convert a plane',
        'Use this option to pick an existing vertical Rhino clipping plane.'
      ]
    }
  ],
  rsDiagramArrow: [
    {
      box: [2, 2, 73, 28],
      pin: [38, 16],
      zh: [
        '箭头与路径',
        '动线转角选折线，气流走向可选平滑。箭头放在终点时，按行进方向拾点。'
      ],
      en: [
        'Head and path',
        'Use corners for a route or a smooth path for airflow. With an end head, pick points in the direction of travel.'
      ]
    },
    {
      box: [2, 30, 73, 25],
      pin: [68, 42],
      zh: [
        '宽度与比例',
        '先定杆宽，再调箭头大小乘数。虚线太密时调整线型比例。'
      ],
      en: [
        'Width and scale',
        'Set the shaft width first, then the head multiplier. Adjust linetype scale to space the dashes.'
      ]
    },
    {
      box: [2, 55, 45, 7],
      pin: [27, 58.5],
      zh: ['拾取现有曲线', '已有开放曲线时直接选作路径，省去逐点重画。'],
      en: [
        'Reuse a curve',
        'Pick an existing open curve to avoid tracing the route again.'
      ]
    },
    {
      box: [48, 80.6, 49, 7.2],
      pin: [62, 84.2],
      zh: ['确认与取消', '预览方向和粗细，确认后生成。取消会放弃本次预览。'],
      en: [
        'Confirm or cancel',
        'Check direction and weight. Confirm to create geometry or cancel to discard the preview.'
      ]
    }
  ],
  rsDiagramArrowEdit: [
    {
      box: [2, 2, 73, 28],
      pin: [55, 17],
      zh: [
        '读取原样式',
        '选择已有示意箭头，检查从它读回的箭头位置、路径和线型。'
      ],
      en: [
        'Read the style',
        'Select a diagram arrow to load its head position, path type and linetype.'
      ]
    },
    {
      box: [2, 30, 73, 25],
      pin: [33, 41],
      zh: ['局部调整', '只想突出主流线时，增大宽度并检查箭头与杆身的比例。'],
      en: [
        'Emphasize a route',
        'Increase the width for a primary route and check the head relative to the shaft.'
      ]
    },
    {
      box: [2, 56, 47, 19],
      pin: [32, 65.5],
      zh: [
        '移动折点',
        '按这里的提示回到视口，点橙色路径的控制点，再点新位置。'
      ],
      en: [
        'Move a point',
        'Follow the prompt in the viewport. Pick a control point on the orange path and its new position.'
      ]
    },
    {
      box: [48, 76, 49, 22],
      pin: [75, 87],
      zh: ['应用修改', '回车或确认更新原箭头，按 Esc 放弃这轮修改。'],
      en: [
        'Apply changes',
        'Press Enter or confirm to update the arrow. Esc discards this edit.'
      ]
    }
  ],
  rsDiagramArrowMatch: [
    {
      box: [6, 11, 87, 30],
      pin: [12, 18],
      zh: ['样板箭头', '先选样板。图中用上方的橙色实线箭头作为样板。'],
      en: [
        'Source arrow',
        'Select the reference first, here the straight orange arrow at the top.'
      ]
    },
    {
      box: [5, 48, 39, 40],
      pin: [19, 77],
      zh: ['待匹配箭头', '再选要改样式的箭头，可一次选择多支。'],
      en: ['Targets', 'Select one or more arrows to restyle.']
    },
    {
      box: [56, 48, 39, 40],
      pin: [84, 78],
      zh: [
        '保留路线',
        '下方箭头的杆宽和箭头形状已经统一，弯曲的路线仍然保留。'
      ],
      en: [
        'Same route',
        'The lower arrow adopts the shaft width and head shape while keeping its curved path.'
      ]
    }
  ],
  rsHeightDot: [
    {
      box: [2, 2, 96, 9],
      pin: [24, 6.5],
      zh: ['高度或坐标', '只标标高时选高度。需要给定位点报数时切到 XYZ。'],
      en: [
        'Height or coordinates',
        'Use height for levels and XYZ to report the full position.'
      ]
    },
    {
      box: [2, 11, 96, 18],
      pin: [76, 20],
      zh: ['单位和精度', '以米显示并保留三位小数，可以读到毫米。'],
      en: [
        'Units and precision',
        'Three decimal places in metres give millimetre resolution.'
      ]
    },
    {
      box: [2, 29, 96, 28],
      pin: [44, 43],
      zh: [
        '参考平面',
        '设置工作平面后勾选使用，再读状态栏确认基准。局部高度可能是负值。'
      ],
      en: [
        'Reference plane',
        'Set and enable the plane. Check the status before placing labels. Local heights can be negative.'
      ]
    },
    {
      box: [2, 66, 36, 29],
      pin: [25, 80.5],
      zh: ['连续拾点', '在视口逐点放置文字点。结束时已放置的标记会留下。'],
      en: [
        'Place multiple dots',
        'Pick successive points in the viewport. Placed dots remain after you finish.'
      ]
    }
  ],
  rsQuickMeasure: [
    {
      box: [4, 3, 92, 20],
      pin: [33, 12],
      zh: [
        '点位测量',
        '量斜坡可分别取两点直线距离、水平距离和垂直高差，三者含义不同。'
      ],
      en: [
        'Point measurements',
        'On a slope, distinguish the direct distance from its horizontal run and vertical rise.'
      ]
    },
    {
      box: [4, 25, 92, 26],
      pin: [74, 38],
      zh: [
        '对象测量',
        '封闭轮廓用面积与周长，实体用体积。外包框适合快速估算占地。'
      ],
      en: [
        'Object measurements',
        'Read area and perimeter for a closed outline, volume for a solid or bounding dimensions for a footprint.'
      ]
    },
    {
      box: [3, 52, 94, 17],
      pin: [32, 60.5],
      zh: [
        '读数基准',
        '先确认单位、小数位和方向基准。检查倾斜物体时尤其要留意方向。'
      ],
      en: [
        'Readout settings',
        'Check units, decimals and reference axes, especially for tilted objects.'
      ]
    },
    {
      box: [2, 78, 54, 7],
      pin: [46, 81.5],
      zh: ['清除范围', '只清本次，或清理文档内本工具的全部测量标记。'],
      en: [
        'Cleanup scope',
        'Clear this run or all measurements made with this tool in the document.'
      ]
    }
  ],
  rsPolylineSection: [
    {
      box: [2, 2, 96, 28],
      pin: [68, 13],
      zh: [
        '当前剖面',
        '用列表切换剖面，起个便于辨认的名称，按模型尺寸设剖切深度。'
      ],
      en: [
        'Active section',
        'Choose a section, give it a recognizable name and set a depth appropriate to the model.'
      ]
    },
    {
      box: [2, 24, 64, 14],
      pin: [14, 33],
      zh: ['填充与反向', '切口需要实色时勾选填充。切掉了想看的部分时点反向。'],
      en: [
        'Fill and reverse',
        'Fill the cut for a solid cap or reverse the side if it hides the part you need.'
      ]
    },
    {
      box: [2, 38, 52, 8],
      pin: [48, 42],
      zh: ['视图控制', '在当前视口启用剖切，再对齐视图查看剖面。'],
      en: [
        'Viewport',
        'Enable clipping in this viewport and align the view to inspect the section.'
      ]
    },
    {
      box: [2, 46, 52, 16],
      pin: [15, 55],
      zh: [
        '创建与拾取',
        '没有路径时新建剖面。已有水平开放曲线时可从曲线新建。'
      ],
      en: [
        'Create or pick',
        'Sketch a new section or build one from a horizontal open curve.'
      ]
    },
    {
      box: [2, 65, 96, 32],
      pin: [75, 81],
      zh: ['状态提示', '操作时看这里的提示，再到视口依次拾点或选曲线。'],
      en: [
        'Status',
        'Follow the prompts when picking points or selecting a curve in the viewport.'
      ]
    }
  ],
  rsShadowRender: [
    {
      box: [1, 2, 73, 94],
      pin: [34, 31],
      zh: [
        '冻结的视角',
        '这里是等候渲染的预览区。先在 Rhino 构图，再打开窗口锁定取景。'
      ],
      en: [
        'Frozen view',
        'This preview is waiting for a render. Compose the view in Rhino before opening the window.'
      ]
    },
    {
      box: [76, 8, 21, 20],
      pin: [91, 15],
      zh: ['输出', '先定宽高比，试图用低分辨率。确认构图之后再提高质量。'],
      en: [
        'Output',
        'Choose the aspect ratio and test at a low resolution. Increase quality once the framing is right.'
      ]
    },
    {
      box: [76, 30, 21, 42],
      pin: [80, 48],
      zh: [
        '后期调色',
        '渲染完成后微调曝光、阴影和高光。比较前后效果时可按住看原图。'
      ],
      en: [
        'Adjustments',
        'Tune exposure, shadows and highlights after rendering. Hold the comparison button to see the original.'
      ]
    },
    {
      box: [76, 80, 23, 9],
      pin: [93, 83],
      zh: ['渲染', '检查右侧的建筑风格设置，开始渲染后在左下角看进度。'],
      en: [
        'Render',
        'Check the architectural style settings, start the render and follow progress at the lower left.'
      ]
    },
    {
      box: [76, 90, 23, 9],
      pin: [80, 94],
      zh: ['保存', '保存主图，也可以单独保存阴影或 AO，方便后期叠图。'],
      en: [
        'Save',
        'Save the main image or separate shadow and ambient occlusion passes for compositing.'
      ]
    }
  ]
}
