import type { Region } from './studioRegions'
export const outsideTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {
  rsMeshFacade: [
    { key: 'rsMeshFacade', zh: '距离驱动', en: 'Distance' },
    { key: 'rsMeshFacadeColor', zh: '顶点颜色驱动', en: 'Vertex color' }
  ]
}
export const outsideRegions: Record<string, Region[]> = {
  rsCadReceivePending: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '确认 CAD 已发送',
        '先在 CAD 端发送。这个命令只检查已经排队的批次。'
      ],
      en: [
        'Finish sending in CAD',
        'Send from CAD first. This command checks batches that are already queued.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '切到目标文件',
        '在 Rhino 里运行。等命令结束并进入空闲状态后，核对传输编号和对象数。'
      ],
      en: [
        'Pick the destination',
        'Run in the target Rhino file. Once Rhino is idle, check the transfer ID and object count.'
      ]
    }
  ],
  rsDynamicComponentSelfTest: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['逐项检查', '在临时文档里跑组件测试，不需要先选模型。'],
      en: [
        'Individual tests',
        'Tests run in temporary documents. No selection is required.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '读检查结果',
        '在命令历史里看汇总。若有失败，向上找对应项的名称和原因。'
      ],
      en: [
        'Read the report',
        'Check the summary in command history. Scroll back for the name and reason of any failed check.'
      ]
    }
  ],
  rsImportDynamicDwg: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['导入原图', '选择带动态块的 DWG。导入期间保持当前文件和单位不变。'],
      en: [
        'Choose a drawing',
        'Choose a DWG with dynamic blocks. Keep the active file and units unchanged during import.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '试切可见性',
        '以门为例。选中已转换的实例，切换原图已有的状态，核对位置和外形。'
      ],
      en: [
        'Test visibility',
        'For a converted door, switch its original visibility states and compare placement and shape.'
      ]
    }
  ],
  rsWallAutoJoin: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['同一维度', '在平面上选一组相交的二维墙，或另选一组三维墙。'],
      en: [
        'One dimension',
        'Select intersecting 2D walls together, or use a separate set of 3D walls.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '检查交点',
        '回车后检查交接处是否接顺。已画好的墙也可以通过 rsWallReconnect 重建交接。'
      ],
      en: [
        'Inspect the joint',
        'Press Enter and check the junction. Use rsWallReconnect to rebuild existing joints as well.'
      ]
    }
  ],
  rsColumnDupEdge: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['选参数柱', '选完整的柱，再按命令提示取边。'],
      en: [
        'Select the column',
        'Select the whole column and follow the edge prompts.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '保留空间位置',
        '提取的边线留在原来的三维位置，可用作放样或定位线。'
      ],
      en: [
        'Keep 3D placement',
        'Use the copied edges at their original positions as guides for lofting or layout.'
      ]
    }
  ],
  rsColumnMake2D: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['先调视口', '要画柱立面，先切到正视图，再选完整参数柱。'],
      en: [
        'Set the view',
        'For a column elevation, switch to Front before selecting the column.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['检查线稿', '在 Make2D 里确认投影方向、隐藏线和输出图层。'],
      en: [
        'Check linework',
        'Check projection, hidden lines and output layers in Make2D.'
      ]
    }
  ],
  rsColumnToGeometry: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['保留参数副本', '先复制需要继续改截面或柱高的柱。'],
      en: [
        'Keep a copy',
        'Duplicate the column if you may need to change its section or height.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['普通 Brep', '转换后的柱可以直接修剪，原来的柱参数不再可调。'],
      en: [
        'Ordinary Brep',
        'Trim the converted column directly. Its parametric controls are gone.'
      ]
    }
  ],
  rsSlabToGeometry: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '先核对厚度',
        '选中楼板，在属性里确认 Thickness。如果还会调整，先存一份参数副本。'
      ],
      en: [
        'Check thickness',
        'Confirm Thickness in Properties. Keep a parametric copy for later revisions.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '普通 Brep',
        '转换后可直接做布尔切割，但无法再通过楼板厚度参数联动调整。'
      ],
      en: [
        'Ordinary Brep',
        'Cut the result with solid booleans. The slab thickness control no longer drives it.'
      ]
    }
  ],
  rsStairDupEdge: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['选择三维楼梯', '先选整座楼梯，退出控制点或子对象选择。'],
      en: [
        'Select a 3D stair',
        'Leave point and subobject selection and pick the whole staircase.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '提取空间边',
        '按提示复制所需的踏步边。要画平面投影时请用 rsStairMake2D。'
      ],
      en: [
        'Copy edges in space',
        'Follow the prompts for tread edges. Use rsStairMake2D for a flat projection.'
      ]
    }
  ],
  rsStairToGeometry: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['先检查参数', '核对梯段和扶手，保留一份还可以改级数的副本。'],
      en: [
        'Check the stair',
        'Check flights and rails. Duplicate the stair to keep editable step counts.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '分构件输出',
        '转换为普通 Brep 构件。原本开放的扶手表面不会自动封口。'
      ],
      en: [
        'Separate parts',
        'Get ordinary Breps. Open handrail surfaces remain open.'
      ]
    }
  ],
  rsMeshFacadeExplode: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '确认源对象',
        '参数表皮会被移除。还要改映射时，请改用属性页里的 Bake。'
      ],
      en: [
        'Check the source',
        'Exploding removes the parametric facade. Use Bake in Properties to keep it editable.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '普通单元',
        '图中拉开了间距帮助看清单元。实际保持原位置，输出 Mesh 或 SubD。'
      ],
      en: [
        'Ordinary units',
        'The diagram separates units for clarity. Actual meshes or SubDs keep their positions.'
      ]
    }
  ],
  rsMeshFacadeDupBorder: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '找开口',
        '示意的是一块有开放边的表皮。封闭的单元可能没有可提取的边界。'
      ],
      en: [
        'Find an opening',
        'This example has open edges. A closed unit may have no border to copy.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['只取裸边', '橙色线沿开放边界走。内部共用边不会出现在这组线里。'],
      en: [
        'Naked edges only',
        'Orange follows open boundaries. Shared interior edges are omitted.'
      ]
    }
  ],
  rsMeshFacadeDupEdge: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['整件选取', '网格上的三角形也有内部边，提取前先看清单元构造。'],
      en: [
        'Whole facade',
        'Check triangulation first. Internal diagonals also count as edges.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['全部拓扑边', '每条拓扑边生成一段直线，包含内部边。'],
      en: [
        'All topology edges',
        'Each topology edge gives one line, including interior edges.'
      ]
    }
  ],
  rsMeshFacadeMake2D: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '定投影方向',
        '选完整表皮，旋转到想表达的视角。出立面时建议先切换正投影视图。'
      ],
      en: [
        'Frame the view',
        'Pick the whole facade. For elevations, set a parallel view first.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '输出线稿',
        '在 Make2D 中检查隐藏线选项。表皮改动后要重新生成投影。'
      ],
      en: [
        'Generate linework',
        'Review hidden line options in Make2D. Project again after changing the facade.'
      ]
    }
  ],
  rsMeshFacadeRead: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['选操作', '回车默认 Make2D。想取一道剖面时改选 Section。'],
      en: [
        'Choose an action',
        'Enter runs Make2D. Choose Section for a single cut.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '指定剖切位置',
        '按 Rhino 提示定剖切面，得到交线。原表皮保留，可以换个位置再取。'
      ],
      en: [
        'Set the cut',
        'Define a cutting plane as prompted. The source remains available for another section.'
      ]
    }
  ],
  rsNurbsFacadeDupBorder: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '找开口',
        '示意的是一块有开放边的表皮。封闭的单元可能没有可提取的边界。'
      ],
      en: [
        'Find an opening',
        'This example has open edges. A closed unit may have no border to copy.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['只取裸边', '橙色线沿开放边界走。内部共用边不会出现在这组线里。'],
      en: [
        'Naked edges only',
        'Orange follows open boundaries. Shared interior edges are omitted.'
      ]
    }
  ],
  rsNurbsFacadeDupEdge: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['整件选取', '选中参数表皮，按 Rhino 提示选择构件边。'],
      en: [
        'Whole facade',
        'Select the facade, then follow the prompts for component edges.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '构件边线',
        '选到的构件边线保持三维位置。只要开口轮廓请用 DupBorder。'
      ],
      en: [
        'Component edges',
        'Picked edges keep their 3D positions. Use DupBorder for open loops only.'
      ]
    }
  ],
  rsNurbsFacadeMake2D: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '定投影方向',
        '选完整表皮，旋转到想表达的视角。出立面时建议先切换正投影视图。'
      ],
      en: [
        'Frame the view',
        'Pick the whole facade. For elevations, set a parallel view first.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '输出线稿',
        '在 Make2D 中检查隐藏线选项。表皮改动后要重新生成投影。'
      ],
      en: [
        'Generate linework',
        'Review hidden line options in Make2D. Project again after changing the facade.'
      ]
    }
  ],
  rsNurbsFacadeRead: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['选操作', '回车默认 Make2D。想取一道剖面时改选 Section。'],
      en: [
        'Choose an action',
        'Enter runs Make2D. Choose Section for a single cut.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '指定剖切位置',
        '按 Rhino 提示定剖切面，得到交线。原表皮保留，可以换个位置再取。'
      ],
      en: [
        'Set the cut',
        'Define a cutting plane as prompted. The source remains available for another section.'
      ]
    }
  ],
  rsWall2D: [
    {
      box: [2, 1, 94, 14],
      pin: [80.02, 8],
      zh: [
        '绘制方式',
        '直接进入二维模式。画新墙选直线、圆弧或控制点曲线，有平面底图就拾取曲线。'
      ],
      en: [
        'Drawing mode',
        'Start in 2D. Draw lines, arcs or control point curves, or pick existing curves from a plan.'
      ]
    },
    {
      box: [2, 18, 94, 11],
      pin: [80.02, 23.5],
      zh: ['墙厚', '先核对文档单位。图中的 0.2 米就是 200 毫米。'],
      en: [
        'Thickness',
        'Check the document units first. Here, 0.2 meters equals 200 mm.'
      ]
    },
    {
      box: [2, 29, 94, 14],
      pin: [80.02, 36],
      zh: [
        '绘制基线',
        '按中心线还是左右边画墙，取决于底图给的是轴线还是边线。'
      ],
      en: [
        'Baseline',
        'Choose the center or either side according to the linework you are tracing.'
      ]
    },
    {
      box: [2, 43, 94, 21],
      pin: [80.02, 53.5],
      zh: [
        '常用墙厚',
        '点常用数值快速换墙厚。按钮按毫米标注，输入框按文件单位显示。'
      ],
      en: [
        'Presets',
        'Choose a common thickness. Buttons use millimeters and the field uses document units.'
      ]
    },
    {
      box: [2, 64, 94, 23],
      pin: [80.02, 75.5],
      zh: ['二维填充', '选择填充图案。需要更多操作时向下滚动这一栏。'],
      en: [
        'Plan fill',
        'Pick a hatch. Scroll down inside this panel for additional actions.'
      ]
    },
    {
      box: [2, 89.7, 95, 4.6],
      pin: [25, 92],
      zh: ['重新起点', '从另一个位置起笔。画完后点结束并关闭。'],
      en: [
        'Start again',
        'Start another run elsewhere. Finish and close when done.'
      ]
    }
  ],
  rsCurtainWall2D: [
    {
      box: [2, 1, 94, 17],
      pin: [80.02, 9.5],
      zh: [
        '二维绘制',
        '选择直线、圆弧、控制点曲线或拾取曲线。三维模式共用这个窗口。'
      ],
      en: [
        'Draw in plan',
        'Draw a line, arc or control point curve, or pick existing curves. Switch to 3D in the same window.'
      ]
    },
    {
      box: [2, 21, 94, 17],
      pin: [80.02, 29.5],
      zh: ['竖梃', '先定间距，再调宽度和进深。按当前文档单位输入。'],
      en: ['Mullions', 'Set spacing, then width and depth in document units.']
    },
    {
      box: [2, 38, 90, 16],
      pin: [32, 46],
      zh: ['玻璃位置', '先设玻璃夹宽度，再决定玻璃靠外、居中还是靠内。'],
      en: [
        'Glass position',
        'Set the glass clamp width and choose the outer, middle or inner position.'
      ]
    },
    {
      box: [2, 88.5, 95, 5.2],
      pin: [19, 91.1],
      zh: ['另起一段', '想断开路径时从这里重新起笔，完成后点结束绘制。'],
      en: [
        'New run',
        'Start a separate run here and finish drawing when ready.'
      ]
    }
  ],
  rsMeshFacade: [
    {
      box: [1, 6, 97, 23],
      pin: [33, 18],
      zh: [
        '单元和方向',
        '核对 A/B 混合、采样和铺装方向。先看单元朝向，再改渐变。'
      ],
      en: [
        'Units and orientation',
        'Check A/B blending, sampling and tiling direction before adjusting the transition.'
      ]
    },
    {
      box: [1, 29, 97, 26],
      pin: [66, 42],
      zh: [
        '过渡映射',
        '拖动控制点改变从 A 到 B 的变化节奏，预览时对照干扰曲线附近的单元。'
      ],
      en: [
        'Transition curve',
        'Move control points to redistribute the blend. Inspect units near the attractor curve.'
      ]
    },
    {
      box: [1, 55, 97, 15],
      pin: [30, 62.5],
      zh: [
        '输入和原型',
        '换 A 或 B 会影响整片表皮。要改变渐变的位置，重新指定干扰曲线。'
      ],
      en: [
        'Inputs and prototypes',
        'Replacing A or B affects the whole facade. Change the attractors to relocate the gradient.'
      ]
    },
    {
      box: [1, 70, 97, 13],
      pin: [74, 76.5],
      zh: [
        '局部与读取',
        '只换几个单元时用局部替换。需要线稿时直接用读取几何下的 Make2D。'
      ],
      en: [
        'Local edits and reads',
        'Replace individual units locally. Use Make2D under geometry reading for drawings.'
      ]
    },
    {
      box: [1, 83, 97, 7],
      pin: [26, 86.5],
      zh: ['输出', 'Bake 另存普通几何并保留源表皮。分解会移除参数表皮。'],
      en: [
        'Output',
        'Bake keeps the original facade alongside ordinary geometry. Explode removes the parametric source.'
      ]
    },
    {
      box: [1, 91.2, 97, 4],
      pin: [55, 93.2],
      zh: ['应用修改', '检查预览，再点应用修改，把设置写回原对象。'],
      en: [
        'Apply',
        'Inspect the preview, then apply the changes to the original object.'
      ]
    }
  ],
  rsMeshFacadeColor: [
    {
      box: [2, 10, 91, 33],
      pin: [35, 31],
      zh: [
        '颜色与反转',
        '观察黑白区域生成的单元。如果两种单元的位置正好相反，试试黑白反转。'
      ],
      en: [
        'Invert colors',
        'Inspect units in black and white areas. Invert the mapping if A and B are swapped.'
      ]
    },
    {
      box: [2, 45, 91, 12],
      pin: [74, 51],
      zh: [
        '输入和原型',
        '要换造型就编辑单元 A、B。只改分布时，保留这两个单元。'
      ],
      en: [
        'Prototypes',
        'Edit A and B for a new shape. Keep them for changes to distribution alone.'
      ]
    },
    {
      box: [2, 57, 91, 7],
      pin: [24, 60.5],
      zh: ['更新颜色网格', '先提取颜色网格，编辑顶点色，回到这里拾取并更新。'],
      en: [
        'Update the colored mesh',
        'Extract the color mesh, paint its vertices and return to pick the edited mesh.'
      ]
    },
    {
      box: [2, 64, 91, 10],
      pin: [67, 69],
      zh: ['局部替换', '只在少数位置换单元，想跟随整体规则时再恢复默认。'],
      en: [
        'Local override',
        'Override a few units and restore defaults to follow the overall rule again.'
      ]
    },
    {
      box: [2, 74, 91, 16],
      pin: [34, 82],
      zh: [
        '取线与输出',
        '要收边线就用复制边界。普通几何输出前先确认是否保留表皮。'
      ],
      en: [
        'Read or export',
        'Copy borders for open edges. Decide whether to keep the facade before outputting ordinary geometry.'
      ]
    },
    {
      box: [2, 89.8, 91, 4],
      pin: [63, 91.8],
      zh: ['确认结果', '预览后应用修改。仅做试验时可取消修改。'],
      en: ['Confirm', 'Apply after previewing, or cancel to discard the trial.']
    }
  ]
}
