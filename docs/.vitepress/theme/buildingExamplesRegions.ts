import type { Region } from './studioRegions'
export const buildingExamplesTabs: Record<
  string,
  { key: string; zh: string; en: string }[]
> = {}
export const buildingExamplesRegions: Record<string, Region[]> = {
  rsWall2DProperties: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['选中二维隔墙', '毫米文件里，两道原厚 200 的墙可以一起选。'],
      en: [
        'Select plan walls',
        'Select both 200 mm walls in the millimeter file.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['输入新厚度', '输入 120 后核对交接。米文件里的相同厚度要填 0.12。'],
      en: [
        'Set the thickness',
        'Enter 120 and inspect the joints. In a meter file the same thickness is 0.12.'
      ]
    }
  ],
  rsWallConnect: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['点要留下的一侧', '依次点选两堵墙。这里要保留横墙左侧和竖墙下侧。'],
      en: [
        'Pick the parts to keep',
        'Pick both walls on the retained sides. Here we keep the left and bottom runs.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['检查转角', '墙端接到交点，两堵墙仍然可以分别选中。'],
      en: [
        'Check the corner',
        'Ends meet at the intersection. Each wall remains selectable.'
      ]
    }
  ],
  rsWallReconnect: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['找残留边线', '移动支墙或改墙厚以后，检查交点附近有没有错开的边。'],
      en: [
        'Inspect the crossing',
        'Look for stale edges after moving a branch or changing thickness.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['重建交接', '选择交点周围同为二维或同为三维的墙，再检查 T 形连接。'],
      en: [
        'Rebuild',
        'Select walls of the same dimension around the crossing and check the T junction again.'
      ]
    }
  ],
  rsFilletWall: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['保留哪边', '依次点两堵等宽墙要保留的部分，橙点表示点选位置。'],
      en: [
        'Choose sides',
        'Pick the retained sides on equal-width walls at the orange dots.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['看中心线半径', '圆角半径沿墙轴线量。填 0 可以回到直接相接。'],
      en: [
        'Radius',
        'Measure the radius along the axis. Enter zero for a sharp connection.'
      ]
    }
  ],
  rsChamferWall: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['选择顺序', '先点横墙再点竖墙，两个退距按点选顺序对应。'],
      en: [
        'Pick order',
        'Pick the horizontal then vertical wall. The two offsets follow this order.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['检查切角', '两段退距一样时，直角墙角会切出一条 45° 斜边。'],
      en: [
        'Check the chamfer',
        'Equal setbacks on perpendicular walls give a 45° cut.'
      ]
    }
  ],
  rsBreakWall: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['指定断点', '点墙轴线上的分界位置，避开整个门窗或电梯洞口。'],
      en: [
        'Pick the break',
        'Choose a point on the wall axis clear of door, window and elevator openings.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['两段独立', '这里没有挖掉一截墙。断点两边的墙可以分别选中和修改。'],
      en: [
        'Two pieces',
        'The cut leaves no gap. Select and edit each side separately.'
      ]
    }
  ],
  rsWallExtend: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['先定目标', '先点绿色位置的目标墙，再点横墙靠近缺口的橙色一端。'],
      en: [
        'Target first',
        'Pick the target at green, then the end of the horizontal wall at orange.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['延伸到位', '确认横墙延伸到目标墙，再检查接缝。'],
      en: [
        'Check the end',
        'Check where the extended wall meets the target and inspect the seam.'
      ]
    }
  ],
  rsWallTrim: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['点多余的一侧', '先选绿色位置的边界墙，再点右侧伸出去的橙色位置。'],
      en: [
        'Pick the excess',
        'Pick the boundary at green and the projecting end at orange.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['保留另一侧', '回车后右侧多余部分被剪掉。检查剩下的墙段和洞口。'],
      en: [
        'Keep the other side',
        'Enter removes the excess on the right. Check the remaining span and openings.'
      ]
    }
  ],
  rsWallAttach: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['指定墙顶', '选择三维墙并选 Top。橙线表示斜屋面的位置。'],
      en: [
        'Choose Top',
        'Select a 3D wall and choose Top. Orange marks the sloping roof.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['贴合屋面', '拾取覆盖墙顶的目标面。检查斜面低端是否碰到门窗。'],
      en: [
        'Follow the roof',
        'Pick a face covering the wall top and check headroom above openings at the low end.'
      ]
    }
  ],
  rsWallDetach: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['找已附着的端部', '要换掉上方的屋面时，选墙后只解除 Top。'],
      en: [
        'Identify the end',
        'To change the roof above the wall, detach Top only.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['恢复墙顶', '墙顶恢复原来的轮廓。墙底如果也有附着，仍会保留。'],
      en: [
        'Restore the profile',
        'The original top returns. An attached base remains attached.'
      ]
    }
  ],
  rsEditProfile: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '画目标外轮廓',
        '图中虚线示意要调整的墙顶。准备一条闭合轮廓，按对象类型选择编辑方式。'
      ],
      en: [
        'Plan the outline',
        'The dashed line shows the new top. Prepare a closed profile and choose a method for the object type.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '核对新轮廓',
        '从侧面核对斜边落点，弧墙还需确认沿墙定位还是按弦向投影。'
      ],
      en: [
        'Review the result',
        'Inspect the slope in elevation. For a curved wall, check arc-length versus chord projection.'
      ]
    }
  ],
  rsWallBoolean: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '准备切割实体',
        '橙色框表示两个穿过墙身的封闭实体。需要继续使用时先复制。'
      ],
      en: [
        'Prepare cutters',
        'The orange outlines represent closed cutters through the wall. Duplicate them for reuse.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '检查自由洞口',
        '切割完成后检查洞口两侧。希望整面墙恢复时可以取消开洞。'
      ],
      en: [
        'Inspect openings',
        'Check both faces of the wall. Remove free holes to restore the whole wall.'
      ]
    }
  ],
  rsWallRemoveHole: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '先看有几个洞',
        '同一面墙上有两个自由洞口，执行前确认两个都要填回。'
      ],
      en: [
        'Count free openings',
        'This wall has two free cuts. Check that both should be filled.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['整墙恢复', '同一墙上的自由洞口全部填回，门窗和电梯洞口不受影响。'],
      en: [
        'Restore the wall',
        'All free cuts in that wall are filled. Hosted doors, windows and elevators remain.'
      ]
    }
  ],
  rsStairMake2D: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['先定视角', '要看踏步高差，先从楼梯侧面看，再选完整三维楼梯。'],
      en: [
        'Set the view',
        'Look at the stair from the side to show rises, then select the whole 3D stair.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['检查二维线稿', '核对投影和隐藏线。楼梯改动后重新出图。'],
      en: [
        'Inspect the drawing',
        'Review projection and hidden lines. Regenerate after editing the stair.'
      ]
    }
  ],
  rsRailingToGeometry: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['保留参数副本', '要继续调立柱间距或扶手高度，先复制参数栏杆。'],
      en: [
        'Keep a source',
        'Duplicate the railing if you need to adjust post spacing or rail height later.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '普通构件',
        '转换后可单独编辑构件。要恢复原来的参数对象，可立即撤销。'
      ],
      en: [
        'Ordinary parts',
        'Edit individual parts directly or undo immediately to recover the original railing.'
      ]
    }
  ],
  rsOldTownRoof: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: ['平面轮廓', '先闭合水平轮廓，检查缺口和重复边。'],
      en: [
        'Plan outline',
        'Close a horizontal outline and check for gaps and duplicates.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: ['坡面与屋脊', '输入坡度后检查各片屋面的交线，橙线示意屋脊和斜脊。'],
      en: [
        'Roof and ridges',
        'Enter the pitch and inspect roof intersections. Orange shows the ridge and hips.'
      ]
    }
  ],
  rsRoofTile: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '确定参考线',
        '以屋檐为参考线。工具沿橙线取点，按垂直于参考线的方向排瓦。'
      ],
      en: [
        'Reference curve',
        'Use the eave as the reference. Rows start along the orange line and run perpendicular to it.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '检查方向和间距',
        '蓝线示意瓦列。确认这一坡的间距后，再做相邻屋面。'
      ],
      en: [
        'Check the rows',
        'Blue marks tile rows. Check their spacing before tiling adjacent faces.'
      ]
    }
  ],
  rsPipeSchedule: [
    {
      box: [4, 10, 41, 80],
      pin: [14, 32],
      zh: [
        '选择智能管件',
        '选中包含有效统计记录的管段和弯头。普通 Rhino 管道不会自动计入。'
      ],
      en: [
        'Pick smart parts',
        'Select runs and elbows with valid schedule records. Ordinary Rhino pipes are excluded.'
      ]
    },
    {
      box: [55, 10, 41, 80],
      pin: [83, 68],
      zh: [
        '核对 CSV',
        '打开清单，先看生成单位与参数状态，再查管长、规格和管件数量。'
      ],
      en: [
        'Review the CSV',
        'Check units and parameter status first, then lengths, sizes and fitting counts.'
      ]
    }
  ]
}
