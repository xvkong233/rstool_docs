import type { Region } from './studioRegions'
export const viewToolsTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {}
export const viewToolsRegions: Record<string, Region[]> = {
  rsSetCamera: [
    {
      box: [2, 1, 93, 18],
      pin: [32, 10],
      zh: ['站位和目标', '先在地面上定站位，再点想看的入口。图中站位在原点。'],
      en: [
        'Position and target',
        'Pick the ground position and then the entrance to look at. The example starts at the origin.'
      ]
    },
    {
      box: [2, 20, 93, 14],
      pin: [71, 27],
      zh: [
        '投影与视野角',
        '视野角越大，画面越宽。想让建筑竖线保持竖直，选两点透视。'
      ],
      en: [
        'Projection and field of view',
        'Larger angles widen the frame. Choose two-point perspective for upright verticals.'
      ]
    },
    {
      box: [2, 34, 93, 15],
      pin: [29, 41.5],
      zh: [
        '眼高与朝向',
        '图中眼高为 1.70 米。水平朝向从世界正 Y 轴向正 X 轴增加。'
      ],
      en: [
        'Eye height and heading',
        'Eye height is 1.70 m here. Heading starts at world positive Y and increases towards positive X.'
      ]
    },
    {
      box: [2, 49, 93, 23],
      pin: [73, 60.5],
      zh: [
        '俯仰与目标高度',
        '普通透视里二者联动。两点透视下通过移轴调整画面中心。'
      ],
      en: [
        'Pitch and target height',
        'Pitch and height are linked in perspective. Two-point mode shifts the view centre.'
      ]
    },
    {
      box: [57, 85.3, 41, 6.6],
      pin: [64, 88.6],
      zh: ['应用', '核对竖线和地平线，满意后应用到当前视口。'],
      en: [
        'Apply',
        'Check verticals and horizon, then apply to the active viewport.'
      ]
    }
  ],
  rsCameraPath: [
    {
      box: [2, 1, 95, 12],
      pin: [70, 7],
      zh: ['片段', '一个片段对应一段镜头。图中用「步行路线」收纳三个视角。'],
      en: [
        'Clips',
        'Use a clip for one sequence. This walkthrough contains three views.'
      ]
    },
    {
      box: [2, 14, 95, 30],
      pin: [25, 29],
      zh: ['关键帧', '按入口、庭院、门厅排序。选中一帧可恢复视角，检查取景。'],
      en: [
        'Keyframes',
        'Sequence the entrance, courtyard and lobby. Restore a frame to inspect its composition.'
      ]
    },
    {
      box: [2, 44, 95, 9],
      pin: [62, 48.5],
      zh: [
        '记录与更新',
        '新增机位用记录，要替换已选机位用更新。上移和下移改变播放次序。'
      ],
      en: [
        'Record or update',
        'Record adds a view. Update replaces the selected view. Move frames up or down to reorder.'
      ]
    },
    {
      box: [2, 54, 95, 11],
      pin: [30, 59.5],
      zh: [
        '时长和帧率',
        '时长控制走完一段要多久，帧率控制导出序列的采样密度。'
      ],
      en: [
        'Duration and FPS',
        'Duration controls travel time. FPS controls exported frame density.'
      ]
    },
    {
      box: [2, 65, 95, 25],
      pin: [76, 77.5],
      zh: [
        '播放与导出',
        '预览拐弯和速度，再导出 PNG 序列。也可以只生成路径曲线或关键帧点。'
      ],
      en: [
        'Playback and export',
        'Preview turns and pace, then export PNG frames or generate path curves and keyframe points.'
      ]
    }
  ],
  rsPlaceObjsOnCrv: [
    {
      box: [3, 1, 91, 20],
      pin: [30, 11],
      zh: [
        '三组必选对象',
        '先选源物体、目标曲线和已有目标点。点决定位置，曲线提供朝向。'
      ],
      en: [
        'Required inputs',
        'Pick sources, target curves and existing point objects. Points set locations and curves supply directions.'
      ]
    },
    {
      box: [3, 21, 91, 12],
      pin: [74, 27],
      zh: ['参照面', '坡地布置时选择参照面，利用附近法线控制朝向。'],
      en: [
        'Reference surface',
        'For sloping terrain, use a reference surface for local normals.'
      ]
    },
    {
      box: [3, 33, 91, 12],
      pin: [29, 39],
      zh: ['定位点', '默认用底部中心。路灯插入位置偏了，可手动指定灯杆脚点。'],
      en: [
        'Base point',
        'The default is bottom centre. Pick a pole foot if the lamp appears offset.'
      ]
    },
    {
      box: [3, 46, 91, 23],
      pin: [68, 57.5],
      zh: [
        '转角与预览',
        '需要变化时勾选随机旋转。先看外框预览，检查是否贴住目标点。'
      ],
      en: [
        'Rotation and preview',
        'Enable random rotation for variation. Inspect the box preview at the target points.'
      ]
    },
    {
      box: [3, 78, 50, 17],
      pin: [29, 86.5],
      zh: ['生成', '核对位置和朝向后生成。按钮未亮时先看上方的选择数量。'],
      en: [
        'Generate',
        'Check positions and orientation. Review selection counts if the button is disabled.'
      ]
    }
  ],
  rsSprinkerMutiple: [
    {
      box: [2, 1, 95, 17],
      pin: [24, 9.5],
      zh: ['散布对象', '选多种树和一块地形，把道路或建筑所在区域设为排除区。'],
      en: [
        'Inputs',
        'Pick tree variants and terrain. Exclude roads or building footprints.'
      ]
    },
    {
      box: [2, 19, 95, 25],
      pin: [68, 31.5],
      zh: [
        '出现比例',
        '提高主树种的权重。比例决定被选中的机会，数量还会受间距限制。'
      ],
      en: [
        'Weights',
        'Raise the dominant species’ weight. Spacing can still limit the total count.'
      ]
    },
    {
      box: [2, 45, 95, 24],
      pin: [29, 57],
      zh: [
        '数量与间距',
        '先调分布和间距，再调旋转和缩放。间距检查的是放置点。'
      ],
      en: [
        'Count and spacing',
        'Set distribution and spacing before rotation and scale. Spacing applies to placement points.'
      ]
    },
    {
      box: [2, 70, 95, 15],
      pin: [75, 77.5],
      zh: ['噪波', '需要成片或留白时改用噪波分布，再调尺度、强度和层数。'],
      en: [
        'Noise',
        'Choose a noise distribution for clusters or clearings. Tune scale, strength and octaves.'
      ]
    },
    {
      box: [2, 85, 95, 14],
      pin: [36, 92],
      zh: [
        '预览与随机种子',
        '先用外框检查分布。保留种子便于对照，重新随机可换一版。'
      ],
      en: [
        'Preview and seed',
        'Check the wire boxes. Keep the seed for comparisons or randomize for another layout.'
      ]
    }
  ],
  rsSprinkerBrush: [
    {
      box: [2, 1, 95, 16],
      pin: [28, 9],
      zh: ['笔刷内容', '选一组花木，再指定承接笔刷的目标面。'],
      en: [
        'Brush content',
        'Pick plant variants and then the receiving surface.'
      ]
    },
    {
      box: [2, 17, 95, 23],
      pin: [67, 28.5],
      zh: ['出现比例', '在列表里调每个物体的权重，右侧核对选中的物体。'],
      en: [
        'Weights',
        'Adjust source weights in the list and inspect the selected object on the right.'
      ]
    },
    {
      box: [2, 41, 95, 17],
      pin: [29, 49.5],
      zh: [
        '范围和密度',
        '半径控制一笔覆盖的范围，密度控制每次落笔尝试放置的数量。'
      ],
      en: [
        'Radius and density',
        'Radius sets the footprint and density sets attempts per stamp.'
      ]
    },
    {
      box: [2, 58, 95, 22],
      pin: [76, 69],
      zh: [
        '间距与贴合',
        '山坡上的石块可贴合法向。树干要保持竖直时先关闭贴合。'
      ],
      en: [
        'Spacing and alignment',
        'Align rocks to slopes. Leave alignment off for upright tree trunks.'
      ]
    },
    {
      box: [2, 83, 95, 16],
      pin: [57, 91],
      zh: [
        '完成',
        '在视口拖动刷涂，按 Ctrl 配合左键擦除本次预览。点完成保留结果。'
      ],
      en: [
        'Finish',
        'Drag to paint. Use Ctrl with the left button to erase from this preview. Finish commits the placements.'
      ]
    }
  ],
  rsFaceCamera: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['配景朝向', '橙色短箭头代表当前正面，眼睛代表机位。'],
      en: [
        'Initial facing',
        'Orange arrows indicate front directions. The eye marks the camera.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['转向相机', '只绕竖轴转动，各自朝向当前相机位置。'],
      en: [
        'Face camera',
        'Each object rotates around the vertical axis towards the current camera.'
      ]
    }
  ],
  rsBatchViewCapture: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['命名视图', '先把要出图的机位保存成命名视图。'],
      en: ['Named views', 'Save the desired camera positions as named views.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['PNG 文件', '一个视图生成一张图片。导出前核对数量。'],
      en: [
        'PNG files',
        'Each view produces an image. Check the count before export.'
      ]
    }
  ],
  rsBatchSnapshotCapture: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['快照', '保存多种显示状态后，检查每个快照记录了哪些内容。'],
      en: ['Snapshots', 'Check what each snapshot stores before capture.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['逐项输出', '导出会逐个恢复快照。结束后留意模型所在状态。'],
      en: [
        'Capture',
        'Snapshots are restored in turn. Check the final model state.'
      ]
    }
  ],
  rsImportCamFromSU: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['在 SketchUp 复制', '调好相机后，用同步扩展复制相机到 Rhino。'],
      en: [
        'Copy in SketchUp',
        'Frame the scene and use the sync extension to copy the camera to Rhino.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['在 Rhino 接收', '切到目标视口执行导入，检查画面的水平线。'],
      en: [
        'Import in Rhino',
        'Run the import in the destination viewport and check the horizon.'
      ]
    }
  ],
  rsExportCamToSU: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['在 Rhino 取景', '激活取景视口，运行导出命令。'],
      en: [
        'Frame in Rhino',
        'Activate the source viewport and export its camera.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['在 SketchUp 粘贴', '用同步扩展粘贴相机，核对模型坐标和画幅比例。'],
      en: [
        'Paste in SketchUp',
        'Paste through the sync extension. Compare coordinates and aspect ratios.'
      ]
    }
  ],
  rsRandomPtsOnObj: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['完全随机', '局部可能聚成一团，也可能留出空白。'],
      en: ['Random', 'Local clusters and gaps are possible.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['尽量均匀', '倾向于分开散点，仍然具有随机性。'],
      en: ['Even random', 'Samples favour separation but remain random.']
    }
  ],
  rsArrayBetween: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['起点与终点', '示例中 A、B 两点相距 8 米，A 处是原件。'],
      en: ['Start and end', 'A and B are 8 m apart. The original is at A.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['等分数量', '填 4 会新增四份，间隔 2 米，最后一份落在 B。'],
      en: [
        'Division count',
        'Four divisions add four copies at 2 m intervals, ending at B.'
      ]
    }
  ],
  rsRandomChange: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['修改原物体', '这几块板起初平行。如果要保留原方案，请先复制。'],
      en: [
        'Existing objects',
        'The panels start parallel. Duplicate them first to preserve the original design.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['随机转动', '图示固定缩放为 1，只改变朝向。'],
      en: [
        'Random rotation',
        'Both scale limits are 1 here, so only orientation varies.'
      ]
    }
  ],
  rsSprinkerOne: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['选择一件', '以树干底部作为参考点。'],
      en: ['One source', 'Pick the base of the trunk as the reference.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['随机复制', '同一棵树按不同位置、比例复制。'],
      en: [
        'Random copies',
        'Place copies of one tree at varied positions and scales.'
      ]
    }
  ],
  rsMoveToOrigin: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['选基点', '橙点是要归零的基点。先记下平移量。'],
      en: [
        'Reference',
        'The orange point will become the origin. Record the offset.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['整体平移', '整组对象的位置一起改变，相互距离保留。'],
      en: [
        'Whole model',
        'All objects shift together, preserving relative distances.'
      ]
    }
  ],
  rsMoveProject: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['底部中心', '每棵树从各自包围盒的底部中心发出竖直投射线。'],
      en: [
        'Base centre',
        'Each tree projects vertically from its own bounding box base centre.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['逐个落地', '只改变高度。没有命中目标的对象不移动。'],
      en: [
        'Land individually',
        'Only height changes. Objects with no hit stay in place.'
      ]
    }
  ],
  rsLayFlat: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['点选支撑面', '橙线示意选中的底面，深色水平线是当前工作平面。'],
      en: [
        'Support face',
        'Orange marks the selected face and the dark line the construction plane.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['放平', '检查支撑面是否对齐工作平面。'],
      en: ['Lay flat', 'Check alignment with the construction plane.']
    }
  ],
  rsFlattenBlockElevation: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['块内高度', '线段看起来属于同一张平面图，实际却分散在几个 Z 高度。'],
      en: [
        'Original heights',
        'Plan linework can occupy multiple Z levels inside a block.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['统一标高', '选中实例里的几何压到同一标高，三维高度会丢失。'],
      en: [
        'One elevation',
        'Selected instance geometry is flattened to one level, losing depth.'
      ]
    }
  ],
  rsGroupToBlock: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['当前模型的组', '虚线示意组关系。运行前检查整个模型里的组。'],
      en: [
        'Document groups',
        'Dashes represent a group. Review all groups in the model before running.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['嵌套图块', '绿色框示意块层级，转换由内向外进行。'],
      en: [
        'Nested definitions',
        'Green rectangles represent block levels built from the inside out.'
      ]
    }
  ],
  rsExplodeNestedBlocks: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['先预选', '先选外层图块，把范围限制在要展开的实例。'],
      en: ['Preselect', 'Select the outer instances to restrict the scope.']
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['去掉外层', '外层容器展开，末级图块仍然保留。'],
      en: [
        'Remove wrappers',
        'Outer containers are expanded. Leaf blocks remain intact.'
      ]
    }
  ],
  rsEmbedLinkedBlocks: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['外链', '整理交付文件时，先确认能读到外部 3dm。'],
      en: [
        'Linked file',
        'Make sure the external 3dm is accessible before packaging.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['嵌入', '块结构保留，共用定义的实例一起解除外链。'],
      en: [
        'Embedded',
        'Block structure is retained. Instances sharing the definition lose the link together.'
      ]
    }
  ]
}
