import { studioRegions, type Region } from './studioRegions.ts'

// Keys match the screenshot filename without its locale suffix or extension.
export const clientRegions: Record<string, Region[]> = {
  'image-studio': studioRegions.image,
  'vector-studio': studioRegions.vector,
  'layout-studio': studioRegions.layout,
  'canvas-project': [
    {
      box: [3.7, 9.5, 43.8, 68.5],
      pin: [9, 13],
      zh: [
        '分组',
        '虚线框把一张图和一条笔记放在一起。左上角显示组名与节点数量。用箭头工具框选相关节点，按 Ctrl+G 打组，按 Ctrl+Shift+G 解散选中的组。'
      ],
      en: [
        'Groups',
        'The dashed outline holds a picture and a note. The heading shows their group name and node count. Drag a selection around related nodes and press Ctrl+G to group them. Ctrl+Shift+G ungroups a selected group.'
      ]
    },
    {
      box: [54.5, 16.5, 39.6, 34.1],
      pin: [84, 28],
      zh: [
        '图片节点',
        '右边这张庭院照片是光线参考。把自己的图片拖到画布空白处就能添加一张。要沿用这张图继续推敲，先把鼠标移到图片右边缘。'
      ],
      en: [
        'Image nodes',
        'The courtyard photo is a lighting reference. Drop a picture on empty canvas to add another one. To use this photo as an input, hover over its right edge.'
      ]
    },
    {
      box: [5.6, 57.3, 40, 18],
      pin: [36, 69],
      zh: [
        '文本节点',
        '用底部的 T 添加文字。把值得保留的设计决定写在图旁，比如“保留横向分缝”。以后换图时，就知道该对照哪一处。'
      ],
      en: [
        'Text nodes',
        'Use T on the toolbar to add a note. Write down a decision such as “Keep the horizontal joints” beside its reference so you know what to check in the next study.'
      ]
    },
    {
      box: [45.4, 63.5, 9.3, 5.5],
      pin: [50, 66],
      zh: [
        '连线',
        '图中这条线连着两条笔记。想让生成的新图参考原图，从原图右侧圆点拖到空白处，松开后选「图片生成」。只把两张图摆在一起不会建立引用。'
      ],
      en: [
        'Connections',
        'This line joins the two notes. To use an image as a reference, drag from its right-hand dot to empty canvas and choose Generate image. Simply placing images side by side leaves them independent.'
      ]
    },
    {
      box: [1.9, 88.2, 35.2, 9],
      pin: [17, 92.5],
      zh: [
        '缩放与定位',
        '滚轮缩放，按住中键或右键拖动视图。找不到刚才的图时，点「适应画布」看全局。项目很大时打开小地图，用方向键移动，按 Esc 收起。'
      ],
      en: [
        'Navigation',
        'Zoom with the wheel and pan with the middle or right mouse button. Choose Fit content to find a missing reference. On large boards, open the minimap, move with the arrow keys and press Esc to close it.'
      ]
    },
    {
      box: [38, 88.2, 8.5, 9],
      zh: [
        '选择与平移',
        '要移动节点，选箭头工具再拖动卡片。从空白处拖出框可以一次选中多个节点。只想挪动视野时，切到旁边的手掌工具。'
      ],
      en: [
        'Select and pan',
        'Use the arrow to drag a card or start on empty canvas to select several cards. Switch to the hand to move the view while keeping the cards in place.'
      ]
    },
    {
      box: [51.5, 88.2, 31.7, 9],
      pin: [67, 92.5],
      zh: [
        '添加内容',
        '从这里添加文本、图片、视频或音频。上传已有素材时点向上箭头「上传资产」。需要多次沿用相同的模型和尺寸时，可以添加「生成配置」节点。'
      ],
      en: [
        'Add content',
        'Add text, images, video or audio here. Use the up arrow to upload existing assets. Add a generation configuration node to reuse model and size settings across studies.'
      ]
    },
    {
      box: [86.6, 88.2, 11.9, 9],
      pin: [92, 92.5],
      zh: [
        '查看与外观',
        '选中一组内容后用「定位所选节点」看局部。最右侧调色盘可换浅色或深色背景，也能把网格改成点阵、线条或留白。'
      ],
      en: [
        'View and theme',
        'Focus on selected nodes to inspect one part of the board. The palette at the far right switches between light and dark backgrounds and dotted, lined or blank canvases.'
      ]
    }
  ],
  'infinite-canvas': [
    {
      box: [1, 10.5, 13.2, 34],
      zh: [
        '项目范围',
        '先看左上角当前显示的项目范围。找自己做过的方案点「项目」，找团队一起做的方案点「团队项目」。常用图片可以去「资产」里找。'
      ],
      en: [
        'Project scope',
        'Check the scope at the top left. Open Projects for your work, Team projects for shared studies, or Assets for reusable references.'
      ]
    },
    {
      box: [38.5, 1.6, 26.4, 4.3],
      zh: [
        '搜索',
        '记得项目名时，直接在顶部搜“图书馆”。如果找不到，先确认左侧选的是哪个空间，再看项目是否已归档。'
      ],
      en: [
        'Search',
        'Type part of a project name, such as “Library”. If nothing appears, check the workspace on the left and look under Archived.'
      ]
    },
    {
      box: [81.5, 10, 16.2, 4.8],
      enBox: [76, 10, 20.5, 4.8],
      zh: [
        '新建或导入',
        '从头做就点橙色的「新建项目」。如果手头已有导出的画布项目文件，用旁边的「导入项目」。普通照片可以等进了项目再拖进去。'
      ],
      en: [
        'Start or import',
        'Use New project for an empty canvas. Use Import projects for an exported canvas project. Drop ordinary photos directly onto the board after opening it.'
      ]
    },
    {
      box: [17.6, 16.8, 80, 24.7],
      pin: [66, 26],
      zh: [
        '常用模板',
        '点大图预览模板。想比较石材和木材，选中间的「材质与氛围」。要研究建筑在场地里的位置和体量，选右边的「体量与场地」。'
      ],
      en: [
        'Featured templates',
        'Open a card to preview its template. Choose Material and mood for a finishes study, or Massing and site to compare how buildings sit on the site.'
      ]
    },
    {
      box: [17.5, 44, 80.2, 33],
      pin: [34, 62],
      zh: [
        '最近项目',
        '点卡片接着做。常改的项目点右上角星标收藏，以后从「已收藏」找。项目多时可以切换到列表视图。'
      ],
      en: [
        'Recent projects',
        'Click a project to resume it. Star a card to find it under Saved, or switch to list view to scan a longer set of projects.'
      ]
    },
    {
      box: [17.5, 79.5, 80.2, 13],
      zh: [
        '更多模板',
        '底部还列出了建筑漫游分镜等模板。点「浏览模板」可以先看每个模板的阶段和节点，再决定用哪一个。'
      ],
      en: [
        'More templates',
        'The lower row includes architectural storyboards. Choose Browse templates to compare stages and nodes before creating a board.'
      ]
    }
  ],
  'canvas-templates': [
    {
      box: [9.4, 18, 24.5, 57],
      zh: [
        '选模板',
        '左边四种模板分别适合梳理概念、对比材质、推敲体量和安排漫游镜头。选中后先看右侧预览，不必逐个创建项目。'
      ],
      en: [
        'Choose a template',
        'Choose a concept study, a material comparison, a massing study or a storyboard. Selecting an item updates the preview before you create anything.'
      ]
    },
    {
      box: [36, 18, 52.3, 33],
      zh: [
        '看阶段',
        '按从左到右的顺序读。图里的「建筑概念推演」先列场地与目标，再做概念推演，最后整理方案表达。创建后可以编辑里面的节点。'
      ],
      en: [
        'Read the stages',
        'Read left to right. Architectural concept starts with Site and goals, moves into Concept development and ends with Design presentation. You can edit the nodes after creation.'
      ]
    },
    {
      box: [36, 73, 31, 10],
      pin: [45, 79],
      zh: [
        '项目名称',
        '把模板名换成容易搜到的名字，比如“滨水图书馆 · 入口方案”。这样同一项目的不同研究就能通过“图书馆”一起找到。'
      ],
      en: [
        'Project name',
        'Give the study a searchable name such as “Waterfront Library – Entrance”. Include “Library” across studies to find them together.'
      ]
    },
    {
      box: [67.5, 73, 20.8, 10],
      pin: [70, 77],
      zh: [
        '项目归属',
        '创建前核对项目要放在哪个空间。图中选的是个人空间。需要和同事一起做时，先确认可选空间和协作权限。'
      ],
      en: [
        'Workspace',
        'Check the destination before creating the project. This example uses a personal workspace. For a shared study, check available workspaces and collaboration permissions.'
      ]
    },
    {
      box: [78, 86.3, 10.4, 6.4],
      enBox: [74.8, 86.3, 13.6, 6.4],
      pin: [86, 90],
      zh: [
        '使用模板创建',
        '点这里创建项目。进入画布后，先把第一组内容换成自己的场地图和任务要求，再往后添加方案。'
      ],
      en: [
        'Create from template',
        'Create the project, then start with your own site image and brief in the first group. Add alternatives in the following groups.'
      ]
    }
  ],
  whiteboard: [
    {
      box: [26.3, 14.6, 47.4, 7.4],
      zh: [
        '绘图工具',
        '先用矩形划出房间，用文字写房间名，再选箭头画动线。画错时切回选择工具，点中图形再调整。手掌工具可以平移整块白板。'
      ],
      en: [
        'Drawing tools',
        'Draw rooms with rectangles, label them with Text and connect them with arrows. Switch to the pointer to adjust a shape or use the hand to pan.'
      ]
    },
    {
      box: [13, 30, 54, 61],
      pin: [45, 63],
      zh: [
        '流线草图',
        '从下方主入口出发，把大厅连到左右两个阅览区，再从庭院引向滨水步道。先画主要去向，再补细节，容易看出哪些路线会交叉。'
      ],
      en: [
        'Circulation sketch',
        'Trace the entrance to the lobby and both reading areas, then connect the garden to the river walk. Draw the main routes first to spot crossings.'
      ]
    },
    {
      box: [70, 45, 17.5, 31],
      pin: [84, 62],
      zh: [
        '讨论要点',
        '图中右边两个色块是画在白板上的文字和图形，导出图片时也能看见。需要同事逐条回复时，改用共享白板的「放置评论」。'
      ],
      en: [
        'Review notes',
        'The colored notes are part of the drawing and appear in image exports. To collect replies at a specific spot, use Place comment on a shared board.'
      ]
    },
    {
      box: [1, 14.5, 3.7, 6.6],
      zh: [
        '文件与共享',
        '左上角三横线打开文件菜单。保留可编辑的白板用 .excalidraw，发一张图给同事看用 PNG。要一起改同一份文件，从这里共享。'
      ],
      en: [
        'File menu',
        'Open the menu at the upper left. Save an editable .excalidraw file, export a PNG for review, or start sharing the same board with colleagues.'
      ]
    },
    {
      box: [92, 14.5, 7, 6.6],
      zh: [
        '素材库',
        '反复用到的入口箭头、图例可以选中后右键加入素材库。下次点右上角的「素材库」，就能把这组标记用在另一张草图上。'
      ],
      en: [
        'Library',
        'Select reusable arrows or legends and right-click to add them to the library. Open Library at the top right to use them on another sketch.'
      ]
    },
    {
      box: [19.5, 92, 24.4, 6],
      enBox: [19.5, 92, 26.5, 6],
      zh: [
        '截图与对齐',
        '连接 Rhino 后可截取当前视图作为底图。打开「自动对齐」，移动矩形让边缘对齐。画自由草图时也可以先关闭吸附。'
      ],
      en: [
        'Capture and align',
        'Capture the connected Rhino view as an underlay. Turn on Auto-align to line up room edges as you drag. Switch it off to position shapes freely.'
      ]
    },
    {
      box: [52.7, 92, 23, 6],
      enBox: [56.3, 92, 33, 6],
      zh: [
        '分镜与评论',
        '看最右侧的白板状态。图里是本地白板，可以整理分镜。共享后可放置评论，想继续做分镜需先停止共享编辑。'
      ],
      en: [
        'Storyboard and comments',
        'Check the board status here. A local board supports storyboards. Share it to place comments, then stop shared editing before resuming storyboard work.'
      ]
    }
  ],
  'mind-map': [
    {
      box: [17, 42, 66, 34],
      enBox: [6, 42, 88, 34],
      pin: [50, 50],
      zh: [
        '中心与分支',
        '从蓝色中心主题往外读。右上「场地调研」下面有步道、日照和交通，左下「方案汇报」下面是要出的图。双击节点可以改名。'
      ],
      en: [
        'Topics and branches',
        'Read out from the blue center. Site study covers the walk, sun and transport. Presentation lists the drawings to produce. Double-click a topic to rename it.'
      ]
    },
    {
      box: [27, 11, 20, 5],
      enBox: [30.5, 11, 27, 5],
      zh: [
        '同级与子级',
        '点「场地调研」，选「子级」加一条调研内容。想加一个和场地调研并列的大类，就选「同级」。输入文字后先结束编辑，再用快捷键。'
      ],
      en: [
        'Sibling or child',
        'Select Site study and choose Child for another field observation. Choose Sibling for another main topic. Finish editing text before using keyboard shortcuts.'
      ]
    },
    {
      box: [47.5, 11, 30.4, 5],
      enBox: [58, 11, 36.3, 5],
      zh: [
        '布局与查找',
        '先折叠细节看主线。用「结构」切换布局，「配色」改外观。分支太多时，按 Ctrl+F 找关键词，再点「适应」看全图。'
      ],
      en: [
        'Layout and search',
        'Collapse branches to review the main topics. Use Layout and Palette to restyle the map. Press Ctrl+F to find a topic and Fit to see the whole map.'
      ],
      pin: [64, 13.5]
    },
    {
      box: [0.5, 16.3, 26, 5],
      enBox: [0.5, 16.3, 33.5, 5],
      pin: [6, 19],
      zh: [
        '插入 Rhino 内容',
        '先选中一个节点。放透视图用 Rhino 截图，放曲线投影用 Rhino 线稿，按工作平面投影就用工作平面线稿。'
      ],
      en: [
        'Rhino input',
        'Select one topic first. Use Rhino Capture for a viewport image, Rhino Vectors for curves projected in the view, or CPlane Vectors for a construction-plane projection.'
      ]
    },
    {
      box: [91.8, 16.3, 7.7, 5],
      pin: [96, 19],
      zh: [
        '导出',
        '要插入汇报文档可以导出 PNG，后续要放大线条可以选 SVG。保留一份 .rsmind 文件，方便以后继续改分支。'
      ],
      en: [
        'Export',
        'Export a PNG for a presentation or an SVG for scalable linework. Save a separate .rsmind file to keep the branches editable.'
      ]
    }
  ],
  'modeling-companion': [
    {
      box: [1.5, 11, 19.2, 26],
      zh: [
        '对话记录',
        '输入 Rhino 文件名或对话名可以找回上次的讨论。开始另一项任务时点「新对话」，避免把两个模型的要求混在一起。'
      ],
      en: [
        'Conversations',
        'Search by a Rhino file or chat name to resume a discussion. Start a new chat for a different task to keep instructions for separate models apart.'
      ]
    },
    {
      box: [21, 11, 77.5, 14.5],
      pin: [37, 20],
      zh: [
        '当前对话',
        '标签下方显示这条对话关联的文件。图里是独立对话，可以先讨论做法。让它查看选中物体之前，核对这里显示的是目标模型。'
      ],
      en: [
        'Active chat',
        'Check the file below the tab. The example is a standalone discussion. Before asking about selected geometry, verify that the target model is linked here.'
      ]
    },
    {
      box: [30, 59.4, 10.8, 4.8],
      enBox: [30, 59.4, 14.5, 4.8],
      pin: [32, 62],
      zh: [
        '工作区',
        '只问操作方法用独立对话。要读取具体物体，切到已连接的 Rhino 文档。涉及 Grasshopper 时，选择对应的工作区。'
      ],
      en: [
        'Workspace',
        'Use a standalone chat for advice. Select a connected Rhino document to discuss specific objects, or the corresponding Grasshopper workspace for a definition.'
      ]
    },
    {
      box: [41.5, 59.4, 10, 4.8],
      enBox: [45, 59.4, 11, 4.8],
      pin: [50, 62],
      zh: [
        '任务模式',
        '想先听思路就选 Chat。想检查脚本再运行就选 Code。要分步处理模型可以用 Agent，不确定时保留自动。'
      ],
      en: [
        'Task mode',
        'Choose Chat to discuss a method, Code to review a script, or Agent for a sequence of modeling actions. Leave Auto selected if unsure.'
      ]
    },
    {
      box: [30, 64.8, 59.5, 20.5],
      pin: [73, 72],
      zh: [
        '输入与附件',
        '说清楚要处理的物体、尺寸和要保留的内容。点加号添加资料，输入 @ 引用文件或输入 / 查看指令。需要读图时别忘了附上截图。'
      ],
      en: [
        'Prompt and files',
        'Describe the objects, dimensions and what should stay unchanged. Add a file with +, type @ for references or / for commands. Include a screenshot for visual questions.'
      ]
    },
    {
      box: [21, 25.5, 77.5, 33],
      pin: [67, 41],
      zh: [
        '回复与结果',
        '发出问题后，在中间看回复、代码或执行结果。涉及模型改动时，先对照文件名和选择范围，再决定是否执行。'
      ],
      en: [
        'Responses',
        'Read answers, code and action results in the center. Check the file and selection before approving changes to geometry.'
      ]
    }
  ],
  'file-search': [
    {
      box: [10, 12.6, 80, 7.6],
      pin: [70, 16],
      zh: [
        '输入关键词',
        '输入项目名的一部分，结果就会缩小到名字匹配的文件和文件夹。再加一个空格和“平面”，只保留名称中同时含有两个关键词的项。'
      ],
      en: [
        'Keywords',
        'Type part of a project name to match file and folder names. Add a space and “floor” to narrow the list to names containing both terms.'
      ]
    },
    {
      box: [10.4, 20.8, 22.2, 5.3],
      enBox: [10.4, 20.8, 24.2, 5.3],
      pin: [18, 23],
      zh: [
        '搜索范围',
        '不确定存在哪个盘时选「全部本地盘」。确定文件在项目共享目录里，就切到「指定文件夹」选目录并扫描。'
      ],
      en: [
        'Scope',
        'Use All local drives if you are unsure of the location. For a shared project folder, choose Folder, select the directory and scan it.'
      ]
    },
    {
      box: [32.8, 20.8, 18.6, 5.3],
      enBox: [35, 20.8, 18.3, 5.3],
      pin: [46, 23],
      zh: [
        '类型与排序',
        '找模型选 Rhino / CAD，想先看刚改过的文件就按最近修改排序。文件刚移进目录又搜不到时，点旁边的刷新按钮。'
      ],
      en: [
        'Filters and sort',
        'Choose Rhino / CAD for models and drawings, then sort by modification time. Refresh the index if a recently moved file is missing.'
      ]
    },
    {
      box: [10.4, 27.4, 72.6, 48],
      zh: [
        '核对结果',
        '同名文件先比所在目录，再看修改时间。图里模型和图纸混在一起，双击之前留意文件名末尾是 .3dm 还是 .dwg。'
      ],
      en: [
        'Results',
        'Check the folder and date to distinguish files with similar names. Look for .3dm or .dwg at the end of a name before double-clicking to open it.'
      ]
    },
    {
      box: [83.2, 27.4, 4.8, 48],
      zh: [
        '更多操作',
        '点结果右边的三个点，可以打开所在文件夹或复制路径。账号支持 Rhino 快看时，还能先预览模型或 CAD 图纸。'
      ],
      en: [
        'Actions',
        'The three dots open the containing folder or copy the path. With Rhino Quick View access you can also preview a model or CAD drawing.'
      ]
    }
  ],
  'material-library': [
    {
      box: [51.5, 11.5, 14, 6],
      enBox: [43.4, 11.5, 20.5, 6],
      zh: [
        '选择根目录',
        '选存放所有材质分类的总文件夹。新增贴图后点旁边的「刷新」，再看左上方当前路径是否正确。'
      ],
      en: [
        'Root folder',
        'Select the parent folder containing your material categories. After adding textures, click Refresh and verify the current path at the upper left.'
      ]
    },
    {
      box: [1.8, 30, 21, 42.2],
      zh: [
        '目录与收藏',
        '先在文件夹树里选分类，再输入关键词。遇到常用木纹可以点卡片上的星标，以后在左侧收藏夹集中查看。'
      ],
      en: [
        'Folders and favorites',
        'Choose a folder, then search by name. Star finishes you often use and return to Favorites to compare them.'
      ]
    },
    {
      box: [24.9, 30.4, 73, 44],
      pin: [66, 55],
      zh: [
        '贴图通道',
        '在缩略图下面核对材质名、贴图数量和通道。图中的 BaseColor 代表基础颜色。如果本来还有法线贴图，先检查文件名和存放目录。'
      ],
      en: [
        'Texture maps',
        'Read the material name, map count and channels below the thumbnail. BaseColor is the color map. If a normal map is missing, check its name and location.'
      ]
    },
    {
      box: [27, 74.5, 15, 5.4],
      zh: [
        '卡片操作',
        '点眼睛先看大图。需要把材质用到模型时，右键卡片选「赋予物体」或「赋予图层」。只想先加进文档就选「导入材质」。'
      ],
      en: [
        'Card actions',
        'Use the eye to preview. Right-click to assign the material to objects or a layer. Choose Import Material to add it to the document for later use.'
      ]
    },
    {
      box: [35.7, 11.5, 15.3, 6],
      enBox: [26.7, 11.5, 16.3, 6],
      zh: [
        '贴图轴',
        '图中是 Box，尺寸为 5,000 毫米。发现木纹或石材比例不对时，先在这里核对尺寸与单位，再给物体赋材质。'
      ],
      en: [
        'Mapping',
        'The current setting is Box at 5,000 mm. If wood grain or stone looks out of scale, check the mapping size and units before assigning the material.'
      ]
    },
    {
      box: [65.5, 11.4, 31.5, 14.5],
      pin: [85, 20],
      zh: [
        '排列与预览',
        '按时间排序找刚加的素材。网格适合看纹理，列表方便比名称。调大缩略图只改变浏览大小，模型上的贴图比例保持不变。'
      ],
      en: [
        'Display',
        'Sort by time to find new files. Use the grid for texture comparisons or the list to compare names. Thumbnail size only changes the preview.'
      ]
    }
  ],
  'material-mapping': [
    {
      box: [30, 37, 32, 6],
      pin: [33, 40],
      zh: [
        '自动贴图轴',
        '打开后，赋材质时会自动加贴图轴。模型已经调好贴图坐标时，先关闭这个开关。'
      ],
      en: [
        'Automatic mapping',
        'Turn this on to add mapping as you assign a material. Switch it off if the model already has the texture coordinates you want.'
      ]
    },
    {
      box: [29.5, 48, 41, 7],
      pin: [58, 51],
      zh: [
        '投影方式',
        '地面这类平面可以选矩形，柱子或盒状物体可先试 Box，再检查拐角的纹理方向。'
      ],
      en: [
        'Mapping type',
        'Use Rectangle for a flat floor. Try Box on a column or solid, then check the grain around its corners.'
      ]
    },
    {
      box: [29.5, 59.5, 40, 7],
      pin: [40, 63],
      zh: [
        '实际尺寸',
        '先读输入框右侧的文档单位。如果一张贴图对应两米宽的墙面，毫米文档里可以填 2000。点保存后再赋材质。'
      ],
      en: [
        'Mapping size',
        'Check the document unit beside the field. For a texture spanning two meters, enter 2000 in a millimeter document. Save before assigning.'
      ]
    }
  ],
  'model-library': [
    {
      box: [49.8, 18.8, 14.2, 4.3],
      zh: [
        '载入模型',
        '点「选择根目录」选包含各个模型分类的文件夹。新增 .3dm 后点「刷新」，再核对下面的当前路径。'
      ],
      en: [
        'Load a library',
        'Choose the root folder containing your model collections. Refresh after adding .3dm files and check the current path below.'
      ]
    },
    {
      box: [7.8, 33, 23.3, 50],
      pin: [18, 60],
      zh: [
        '文件夹树',
        '从这里切到家具、人物或景观。要找办公桌，先点「家具」，再在下方搜索框输入“办公桌”。'
      ],
      en: [
        'Folder tree',
        'Start with a category such as furniture, people or landscape. To find a desk, choose the furniture folder and search for part of its file name.'
      ]
    },
    {
      box: [34.8, 35.1, 60.7, 19],
      pin: [77, 44],
      zh: [
        '缩略图',
        '双击卡片放大预览，比较桌子的朝向和配套座椅。上方可以调整缩略图大小，当前批次看完后点底部「加载更多」。'
      ],
      en: [
        'Previews',
        'Double-click a card to compare desk orientation and seating in a larger preview. Change thumbnail size above, or load more results at the bottom.'
      ]
    },
    {
      box: [32.8, 18.7, 16.8, 4.8],
      zh: [
        '定义类型',
        '准备把文件交给别人时可选「置入」。想保留对原文件的引用，选「置入并链接」或「链接」，并确认源文件能持续访问。'
      ],
      en: [
        'Definition type',
        'Choose Embed to include the geometry in a file you plan to share. For Embed and Link or Link, make sure the source file remains accessible.'
      ]
    },
    {
      box: [68.4, 4.6, 19.4, 4],
      zh: [
        '连接文档',
        '图中还在等待 Rhino。先打开要布置家具的模型，在这里确认文件名，再回到卡片点导入。'
      ],
      en: [
        'Rhino document',
        'The example is waiting for Rhino. Open the model that needs furniture and check its name here before importing.'
      ]
    },
    {
      box: [40.3, 54.1, 13.5, 4.2],
      zh: [
        '放置与收藏',
        '卡片下方可以预览、收藏、导入一个或导入多个。给一排工位放同一张桌子时选「导入多个」，回 Rhino 逐个拾取位置。'
      ],
      en: [
        'Place or save',
        'Use the buttons to preview, favorite, place once or place repeatedly. To furnish a row of desks, choose Import Multiple and pick successive points in Rhino.'
      ]
    }
  ],
  'profile-director': [
    {
      box: [3.4, 16, 92, 6],
      pin: [26, 19],
      zh: [
        '连接提示',
        '蓝条提示当前可以浏览。要应用样式，请在目标 Rhino 模型运行 rsProfileDirector，保持面板打开并点「打开样式库」。'
      ],
      en: [
        'Connection',
        'The blue strip indicates browsing is available. To apply a style, run rsProfileDirector in the target Rhino model, keep the panel open and click Open style library.'
      ]
    },
    {
      box: [4.4, 26, 90, 6],
      pin: [76, 29],
      zh: [
        '本地路径',
        '选「本地」，点「浏览…」找到解压后的总目录，再点「应用地址」。用下面的当前目录确认切换成功。'
      ],
      en: [
        'Library folder',
        'Select Local, browse to the extracted root folder and apply it. Check the Current folder line to confirm the change.'
      ]
    },
    {
      box: [4, 37.5, 17, 6],
      enBox: [4, 37.5, 29, 6],
      pin: [13, 40],
      zh: [
        '三个库',
        '做整套栏杆用样式库，只换一根立柱用组件库，只换扶手轮廓用截面库。橙色下划线表示当前所在的库。'
      ],
      en: [
        'Library tabs',
        'Choose Styles for a complete railing, Components for a post or Profiles for a handrail outline. The orange underline marks the active library.'
      ]
    },
    {
      box: [4.7, 44.7, 89.5, 5.6],
      pin: [48, 47],
      zh: [
        '查找素材',
        '输入名称、分类或描述里的词，再用分类下拉框缩小范围。刚换了文件夹时，点右侧「刷新」重新读取。'
      ],
      en: [
        'Find assets',
        'Search by name, category or description. Narrow the results with the category menu and refresh if you changed the folder.'
      ]
    },
    {
      box: [3.4, 55, 67.3, 44.5],
      zh: [
        '样式卡片',
        '点卡片选中样式。先看造型和构件组合，再在右侧核对完整名称。想继续选其他方案，点「返回结果」。'
      ],
      en: [
        'Style cards',
        'Select a card to compare the shape and parts. Check the full name on the right, then use Back to results to continue browsing.'
      ]
    },
    {
      box: [72.5, 55, 22.6, 44.5],
      zh: [
        '预览与使用',
        '看右边的大图确认样式。连到 Rhino 后点「使用样式」，再回 Rhino 面板选路径并预览。最终走向由模型中的路径决定。'
      ],
      en: [
        'Preview and use',
        'Check the selected design on the right. With Rhino connected, choose Use style, then pick a path and preview it in Rhino. The path sets the final direction.'
      ]
    }
  ],
  'terrain-map': [
    {
      box: [72.3, 4.5, 16.8, 4.2],
      zh: [
        '目标文件',
        '看到「请打开一个模型」，先在 Rhino 打开或新建文件，再从右上角选中它。最后生成的网格会放到这个文件里。'
      ],
      en: [
        'Destination',
        'If prompted to open a model, open or create a Rhino document and select it here. This is where the terrain mesh will be created.'
      ]
    },
    {
      box: [72.4, 25.8, 24, 13.2],
      zh: [
        'Mapbox Token',
        '粘贴自己 Mapbox 账号里的公开令牌，用于获取地形和卫星瓦片。令牌应以 pk. 开头，截图或分享屏幕时保持隐藏。'
      ],
      en: [
        'Mapbox token',
        'Paste a public token from your Mapbox account for elevation and imagery tiles. Use a pk. token and leave it masked when sharing your screen.'
      ]
    },
    {
      box: [23.8, 18.6, 28.8, 4],
      zh: [
        '搜索位置',
        '先搜项目附近的地名，再用地图左上角的加减号查看街区。辨认道路时可从地图右上角换底图。'
      ],
      en: [
        'Locate the site',
        'Search for a nearby landmark. Use the + and − buttons to inspect the block and the layer switch at the upper right of the map to change the basemap.'
      ]
    },
    {
      box: [72.4, 40.4, 24, 21.7],
      zh: [
        '绘制范围',
        '点「绘制范围」后，在左侧地图框出矩形。第一次建议先选一两个街区，确认选区大小和下载量。'
      ],
      en: [
        'Draw an area',
        'Choose Draw selection and mark a rectangle on the map. Start with one or two blocks and check the estimated download.'
      ]
    },
    {
      box: [7, 17.5, 62.4, 80],
      pin: [37, 61],
      zh: [
        '相邻地块',
        '框选后看矩形边缘的箭头。点一次就会移动一个选区的宽度或高度，适合逐块补齐沿河地形。'
      ],
      en: [
        'Adjacent areas',
        'After drawing a rectangle, use its edge arrows to step by exactly one width or height. This helps extend a site along a river block by block.'
      ]
    },
    {
      box: [72.4, 63.8, 24, 16.4],
      zh: [
        '精度与建筑',
        '质量影响网格密度，初始瓦片预算影响首次下载的细节。需要周边体块时，打开下方的「生成 3D 建筑（OSM）」。'
      ],
      en: [
        'Detail and buildings',
        'Quality controls mesh density. The initial tile budget affects the first download. Turn on 3D buildings if you want surrounding OSM building masses.'
      ]
    },
    {
      box: [72.4, 81.8, 24, 13.6],
      zh: [
        '开始生成',
        '按钮是灰色时，先看上方提示，检查目标文件、令牌和选区。开始后等任务完成，再回 Rhino 检查地形位置。'
      ],
      en: [
        'Generate',
        'If the button is disabled, check the message, destination document, token and selection. Wait for the task to finish before checking the mesh in Rhino.'
      ],
      pin: [92, 91]
    }
  ],
  'quick-view-model': [
    {
      box: [6, 14.5, 29.5, 5.5],
      zh: [
        '打开文件',
        '从这里打开本地模型或切换最近浏览过的文件。看左上角的文件名，确认打开的是要检查的那一版。'
      ],
      en: [
        'File',
        'Open a local model or switch to a recent file. Check the file name at the upper left to confirm the revision.'
      ]
    },
    {
      box: [6, 20.8, 17.6, 75],
      zh: [
        '图层树',
        '展开左侧小三角，勾选或隐藏子图层。想看中庭时，先取消勾选 roof，检查完再勾回来。'
      ],
      en: [
        'Layer tree',
        'Expand a branch and toggle its children. Hide roof to inspect the atrium, then switch the layer back on.'
      ]
    },
    {
      box: [45.2, 14.6, 25.9, 5.6],
      zh: [
        '显示模式',
        '用着色看体块，切纯白比较明暗。想找遮挡在屋面下的构件，可以先试 X 光或线框。'
      ],
      en: [
        'Display modes',
        'Inspect massing in Shaded and compare light in White. Try X-ray or Wireframe to see elements behind the roof.'
      ]
    },
    {
      box: [73, 14.6, 14.8, 5.6],
      zh: [
        '命名视图',
        '文件中存过视角时，从下拉框选择就能回到同一机位。切换图层前后用同一个角度比较会更直观。'
      ],
      en: [
        'Named views',
        'Select a saved camera if the file contains one. Return to the same view before and after changing layer visibility for a direct comparison.'
      ]
    },
    {
      box: [24.5, 20.4, 75.4, 76.5],
      pin: [57, 60],
      zh: [
        '模型视图',
        '双击构件聚焦，滚轮缩放，按住中键拖动平移，按 F 再看全貌。查看内部时可以配合下方介绍的剖切工具。'
      ],
      en: [
        'Model view',
        'Double-click an object to focus, scroll to zoom, middle-drag to pan and press F to fit the model. Use sections to inspect the interior.'
      ]
    },
    {
      box: [84.6, 21.5, 14.6, 17.6],
      zh: [
        '操作提示',
        '点命名视图旁边的问号展开这张提示卡。用左键拖动环视，右键拖动旋转模型，按 Esc 取消当前操作。'
      ],
      en: [
        'Controls',
        'The question mark beside Named Views opens this reminder. Left-drag to look around, right-drag to rotate the model and press Esc to cancel.'
      ]
    }
  ],
  'pdf-tools': [
    {
      box: [1.4, 20.7, 11, 76],
      zh: [
        '页面缩略图',
        '图里这本方案册共四页。点第 2 张缩略图可以直接看立面细节，想回封面就点第 1 张。缩略图上方还可以切到书签。'
      ],
      en: [
        'Thumbnails',
        'This booklet has four pages. Click the second thumbnail for façade details or the first for the cover. Switch to bookmarks above the thumbnails.'
      ]
    },
    {
      box: [7.7, 14, 41.3, 5.2],
      enBox: [7.7, 14, 47.6, 5.2],
      pin: [37, 17],
      zh: [
        '阅读与搜索',
        '知道页码就输入数字按回车。看跨页图可以切到对页显示。用搜索找图名时，PDF 需要有能被选中的文字。'
      ],
      en: [
        'Navigation',
        'Type a page number and press Enter, or use Facing pages to inspect a spread. Search works on text that can be selected.'
      ]
    },
    {
      box: [1.1, 8.5, 47, 4.5],
      enBox: [1.1, 8.5, 60, 4.5],
      pin: [9, 10.5],
      zh: [
        '批注',
        '要指出图纸上的位置就用区域高亮或画笔，旁边加一张便签。给同事发意见时选「另存批注」，保留原件。'
      ],
      en: [
        'Annotations',
        'Use Area highlight or Ink to mark a detail and add a note. Choose Save annotated copy to share comments while preserving the original.'
      ]
    },
    {
      box: [13.8, 22.4, 65.6, 75.5],
      zh: [
        '阅读区',
        '按住 Ctrl 滚动滚轮看细部。要改页面上的文字，先在右边点「编辑页面元素」，再双击可以编辑的文字。'
      ],
      en: [
        'Page',
        'Hold Ctrl and scroll to check details. To revise existing text, choose Edit page elements on the right and double-click editable text.'
      ]
    },
    {
      box: [82.8, 13.6, 15.9, 44],
      zh: [
        '整理页面',
        '从这里合并、拆分、提取、删除或旋转页面。只想发第 2 页和第 4 页，点「提取页面」并填写 2,4。'
      ],
      en: [
        'Organize pages',
        'Merge, split, extract, delete or rotate pages. To share only pages 2 and 4, choose Extract pages and enter 2,4.'
      ]
    },
    {
      box: [82.8, 57.6, 15.9, 40],
      zh: [
        '转换与保护',
        '想把封面插到汇报里，选「PDF 转图片」并填第 1 页。附件过大时可先压缩，继续下滑还能加水印。'
      ],
      en: [
        'Convert and protect',
        'To reuse the cover in a presentation, choose PDF to images and select page 1. Compress a large file or scroll down to add a watermark.'
      ]
    }
  ],
  'ai-rendering': [
    {
      box: [69.8, 49.9, 26.3, 7],
      zh: [
        '底图来源',
        '已有图片就点上传。要用 Rhino 模型，先切到想要的视口再获取截图，确认客户端连接的是这个文件。'
      ],
      en: [
        'Source',
        'Upload an existing picture or switch to the desired Rhino viewport and capture it. Check which file the client is connected to first.'
      ],
      pin: [91, 53]
    },
    {
      box: [3.4, 13, 61.5, 54.5],
      zh: [
        '底图预览',
        '图中能看到多个视口。如果只想渲染左边的双塔，先换成单独的透视图再截图，确认画面里没有多余的界面和其他视口。'
      ],
      en: [
        'Base preview',
        'This example includes several views. To render just the towers, capture a single perspective and check that other viewports and toolbars are out of frame.'
      ]
    },
    {
      box: [70, 13, 26, 21.7],
      zh: [
        '渲染模式',
        '从基础渲染试第一版。要跟随另一张图的风格就选参考图，只改入口雨棚则选局部重绘，框住雨棚。'
      ],
      en: [
        'Mode',
        'Start with Base. Use Reference to match a separate style image, or choose Inpaint and mark the entrance canopy to work on that detail.'
      ],
      pin: [88, 23]
    },
    {
      box: [70, 37, 26, 11],
      pin: [75, 42],
      zh: [
        '画面比例',
        '底图是横构图时先选接近的横向比例。换成竖向海报前，检查塔顶和裙房是否还能完整保留。'
      ],
      en: [
        'Aspect ratio',
        'Start with a ratio close to your source. For a portrait poster, check that the tower tops and podium still fit.'
      ]
    },
    {
      box: [70, 58.5, 26, 38],
      zh: [
        '张数与提示词',
        '先出一张检查构图。提示词里写清哪些要保留、哪些要改，比如“保持双塔轮廓，立面增加金色折板，午后侧光”。'
      ],
      en: [
        'Count and prompt',
        'Start with one image to check framing. Specify what stays and what changes, for example “Keep both tower profiles, add gold folded panels and use afternoon side light.”'
      ]
    },
    {
      box: [3.4, 69, 61.5, 27],
      zh: [
        '历史记录',
        '生成后在这里选结果，与底图比较。想接着改就选「设为底图」，想保留几种方向一起看就发送到无限画布。'
      ],
      en: [
        'Filmstrip',
        'Select a result and compare it with the base. Set it as the new base for another pass, or send several options to Infinite Canvas for review.'
      ]
    }
  ],
  workbench: [
    {
      box: [0.3, 10.2, 4.7, 23.5],
      pin: [2.6, 13],
      zh: [
        '左侧导航',
        '从上往下依次是工作台、创作工具、资源社区、我的资源、团队资源和 Simple Coin。想找新素材点指南针，找已收藏的素材点文件夹。'
      ],
      en: [
        'Sidebar',
        'From the top, open Workspace, Creative tools, Resource community, My resources, Team resources or Simple Coin. The compass leads to new resources and the folder to your favorites.'
      ]
    },
    {
      box: [69.3, 4.2, 21.6, 4.2],
      pin: [72, 6.3],
      zh: [
        '选择 Rhino 文件',
        '同时打开多个模型时，从下拉框选目标文件。列表里没看到刚打开的文件，可以点旁边的刷新按钮。'
      ],
      en: [
        'Rhino document',
        'Use the list to choose the model you want to work on. If a newly opened document is missing, refresh the list beside it.'
      ]
    },
    {
      box: [61, 14.2, 19.8, 6.9],
      pin: [65, 18],
      zh: [
        '云空间与资源',
        '这里能看云空间用了多少。点「在线收藏」回到收藏列表，点「已安装」查看下载和安装记录。'
      ],
      en: [
        'Storage and resources',
        'Check cloud storage usage, open your online favorites or select Installed to view download and installation records.'
      ]
    },
    {
      box: [80.8, 14.2, 15, 6.9],
      pin: [92, 18],
      zh: [
        'Simple Coin',
        '这里显示当前可用的额度。想看上一笔 AI 任务花了多少，点余额进入 Simple Coin 的收支明细。'
      ],
      en: [
        'Simple Coin',
        'This shows the available amount. Click the balance to see the transaction history and check the cost of a recent AI task.'
      ]
    },
    {
      box: [7.6, 24.6, 89.3, 16.8],
      pin: [44, 32],
      zh: [
        '创作工具',
        '点常用工具卡片直接打开。找不到白板、PDF 工具或工作室时，点第二排最右边的「全部工具」。'
      ],
      en: [
        'Tool shortcuts',
        'Click a shortcut to launch a tool. For Whiteboard, PDF Tools or the studios, choose All tools at the right end of the second row.'
      ]
    },
    {
      box: [7.6, 42.7, 68.2, 57],
      pin: [34, 64],
      zh: [
        '设计资讯',
        '点感兴趣的封面查看设计案例。想换一批最新资讯，点这一区域右上角的刷新图标。'
      ],
      en: [
        'Design news',
        'Open a cover to read about a design project. Use the refresh icon at the top right of this section to check for new articles.'
      ]
    },
    {
      box: [77, 42.7, 20, 18],
      pin: [93, 50],
      zh: [
        '继续设计',
        '这里显示当前文档名和 Rhino 版本。核对文件后点「浏览创作工具」，就可以挑选接下来要用的工具。'
      ],
      en: [
        'Continue designing',
        'Check the active document and Rhino version here. Click Browse tools to choose what to do next.'
      ]
    },
    {
      box: [77, 62, 20, 37.7],
      pin: [81, 82],
      zh: [
        '最近使用',
        '点名称重新查看用过的资源。要找更早的记录，点「全部」前往「我的资源」中的「最近使用」。'
      ],
      en: [
        'Recently used',
        'Click a resource name to reopen its details. Choose All for the longer history under My resources.'
      ]
    }
  ],
  'resource-community': [
    {
      box: [59.5, 18.6, 14.6, 4.2],
      pin: [65, 21],
      zh: [
        '资源类型',
        '图中只显示 rsProfileDirector 样式。想找家具模型或材质，先换这里的资源类型，再输入关键词。'
      ],
      en: [
        'Resource type',
        'This view shows only rsProfileDirector styles. Switch the type to models or materials before searching for furniture or a finish.'
      ]
    },
    {
      box: [7.5, 25, 70, 3.6],
      pin: [18, 27],
      zh: [
        '样式分类',
        '选「扶手栏杆」看栏杆，选「景观构件」找室外构件。这里的「全部」只取消分类限制，其他筛选条件仍然生效。'
      ],
      en: [
        'Style categories',
        'Choose a category such as railings or landscape elements. All in this row clears the category while leaving the other filters in place.'
      ]
    },
    {
      box: [44.5, 18.6, 14, 4.2],
      pin: [47, 20.8],
      zh: [
        '价格',
        '选「免费」只看免费资源，选「收费」查看标价的资源。要同时比较两种，切回「全部价格」。'
      ],
      en: [
        'Price',
        'Filter by Free or Paid. Select All prices to compare both kinds in one list.'
      ]
    },
    {
      box: [74.5, 18.6, 22.4, 4.2],
      pin: [86, 21],
      zh: [
        '关键词',
        '输入资源名或说明中的词，点放大镜搜索。如果搜不到，先看下方还有哪些筛选条件，再点「清除筛选」试一次。'
      ],
      en: [
        'Search',
        'Enter a word from the name or description and click the magnifier. If no results appear, check the active filters below or choose Clear filters.'
      ]
    },
    {
      box: [7.6, 35, 16.9, 35.8],
      pin: [17, 45],
      zh: [
        '资源卡片',
        '先看预览、名称和标价，再点卡片看详情。图中第一款玻璃栏杆标价 10 SC。收藏后可以在「我的资源」里找回。'
      ],
      en: [
        'Resource card',
        'Review the preview, name and price, then open the card for details. The glass railing shown here is listed at 10 SC. Save a favorite to return to it in My resources.'
      ]
    },
    {
      box: [43.7, 35, 16.9, 35.8],
      pin: [56, 55],
      zh: [
        '免费素材',
        '这款廊架带有绿色「免费」标记。打开详情，点「下载并安装」，就能在「下载与安装」里查看进度。'
      ],
      en: [
        'Free resources',
        'The green label marks this pergola as free. Open its details and choose Download and install. Track progress in Downloads and installations.'
      ]
    },
    {
      box: [87.8, 8.9, 9.1, 4.2],
      pin: [95, 10.9],
      zh: [
        '发布资源',
        '想分享自己做的素材，从这里开始。选择资源类型，填写名称和说明，按提示上传资源包。以后可到「我的资源 → 我的发布」管理。'
      ],
      en: [
        'Publish',
        'Start here to share your own work. Select a type, add a name and description, then follow the prompts to upload the package. Manage it from My resources.'
      ]
    }
  ],
  'simple-coin': [
    {
      box: [9.7, 24.6, 21.3, 10.1],
      pin: [28, 29],
      zh: [
        '可用余额',
        '现在可以使用的 SC。购买收费素材前，把确认窗口里的价格和这项余额对照一下。'
      ],
      en: [
        'Available balance',
        'These credits are ready to use. Compare the price in the purchase confirmation with this balance.'
      ]
    },
    {
      box: [31, 24.6, 21.3, 10.1],
      pin: [44, 29],
      zh: [
        '预留额度',
        '任务先暂时占用的额度。结算时从这里扣掉实际用量，多余部分释放回可用余额。'
      ],
      en: [
        'Reserved balance',
        'Tasks set credits aside here. The actual cost comes out of the reservation, and unused credits return to your available balance.'
      ]
    },
    {
      box: [52.3, 24.6, 42.5, 10.1],
      pin: [68, 29],
      zh: [
        '累计获得与消耗',
        '这两项是累计数。要查某一次消费，往下看收支明细里的任务名称、时间和变动金额。'
      ],
      en: [
        'Account totals',
        'Total earned and Total spent are cumulative. To check a single charge, look for its name, time and amount in the transactions below.'
      ]
    },
    {
      box: [75.2, 37.2, 19.7, 3.8],
      pin: [83, 39],
      zh: [
        '筛选明细',
        '选「收入」查到账记录，选「支出」查实际花费。想按时间还原任务从预留到退回的过程，切回「全部」。'
      ],
      en: [
        'Filter transactions',
        'Use Income for credits and Spending for charges. Switch back to All to follow a task from reservation through release.'
      ]
    },
    {
      box: [9.7, 62.8, 85.1, 9.1],
      pin: [31, 67],
      zh: [
        '先预留',
        '先看这一行。可用额度减少 5.7344 SC，预留额度增加相同数量。此时还不知道任务最终会用掉多少。'
      ],
      en: [
        'Reserve',
        'Start with this row. Available credits fell by 5.7344 SC and reserved credits rose by the same amount. The final cost was still unknown.'
      ]
    },
    {
      box: [9.7, 52.5, 85.1, 9.1],
      pin: [56, 57],
      zh: [
        '再结算',
        '任务实际用了 0.4548 SC，从预留中扣除。「可用变动」为 0，表示结算时没有再从可用余额扣一次。'
      ],
      en: [
        'Settle',
        'The task used 0.4548 SC from the reservation. The zero change in available funds shows that settlement did not charge the available balance again.'
      ]
    },
    {
      box: [9.7, 42.3, 85.1, 9.1],
      pin: [32, 47],
      zh: [
        '退回余量',
        '原先预留的 5.7344 SC 减去实际花费的 0.4548 SC，剩下 5.2796 SC 回到可用余额。'
      ],
      en: [
        'Release',
        'Subtract the 0.4548 SC charge from the 5.7344 SC reservation. The remaining 5.2796 SC is available again.'
      ]
    },
    {
      box: [82.4, 19.2, 12.6, 4.1],
      pin: [89, 21],
      zh: [
        '充值与刷新',
        '「充值」会打开浏览器。完成后回到这里点「刷新」，重新读取账户余额和收支明细。'
      ],
      en: [
        'Top up and refresh',
        'Top up opens your browser. When you return, choose Refresh to update both balances and transactions.'
      ]
    }
  ],
  'creative-tools': [
    {
      box: [22.9, 49.5, 23.9, 14.7],
      zh: [
        '无限画布',
        '从第三行左边打开无限画布。先放参考图、写设计想法，再把 AI 渲染的几版结果发过来对比。'
      ],
      en: [
        'Infinite Canvas',
        'Open the left card in the third row. Collect references, add notes and compare alternatives sent from AI Rendering.'
      ]
    },
    {
      box: [1, 12.2, 18.4, 4.3],
      zh: [
        '创作工具',
        '从客户端左侧回到这张工具清单。卡片左下角写着能否独立运行，右下角的「打开工具」进入对应页面。'
      ],
      en: [
        'Creative Tools',
        'Return to the tool list from the left sidebar. Each card shows whether it runs independently. Open the tool at the bottom right of its card.'
      ]
    },
    {
      box: [76, 1.4, 19, 4.1],
      zh: [
        'Rhino 连接',
        '要生成地形或套用样式，先在 Rhino 打开文件，再从顶栏确认目标文档。只想浏览本地模型时，Rhino 可以不开。'
      ],
      en: [
        'Rhino connection',
        'Open a Rhino file and check the active document here before creating terrain or applying a style. You can browse local models with Rhino closed.'
      ]
    },
    {
      box: [22.9, 33.6, 73.9, 14.5],
      zh: [
        '素材与场地',
        '第二行依次是材质库、模型库和地形下载。选表面纹理用材质库，放家具用模型库，获取场地用地形下载。'
      ],
      en: [
        'Libraries and site',
        'Use the second row for material finishes, model placement and terrain downloads, from left to right.'
      ]
    },
    {
      box: [22.9, 65.8, 73.9, 14.4],
      zh: [
        '排版与讨论',
        '第四行的排版工作室用于出方案册，思维导图整理分支，白板适合画草图和讨论动线。'
      ],
      en: [
        'Present and discuss',
        'The fourth row covers booklet layout, mind maps for organizing ideas and whiteboards for sketching circulation.'
      ]
    },
    {
      box: [22.9, 81.8, 73.9, 14.6],
      zh: [
        '查找与查看',
        '底部从右往左依次可以找文件、用 Rhino 快看预览模型、用 PDF 工具整理方案册。文件搜索也可点顶栏放大镜打开。'
      ],
      en: [
        'Find and view',
        'From right to left, find files, inspect models in Rhino Quick View and organize a PDF. The magnifier in the top bar also opens File Search.'
      ],
      pin: [80, 88]
    }
  ],
  'quick-view-sections': [
    {
      box: [4, 8.5, 91, 12.5],
      pin: [83, 15],
      zh: [
        '已有剖切',
        '勾选第一项读取模型保存的剖切。打开「填充盖板」后，切开的部分更容易和背后的几何区分。'
      ],
      en: [
        'Saved sections',
        'Show sections saved in the model. Cap Fill makes the cuts easier to distinguish from the geometry behind them.'
      ]
    },
    {
      box: [7, 22, 85, 28],
      pin: [30, 35],
      zh: [
        '三向滑块',
        '从 Z 滑块开始，水平切开楼层。沿 X 或 Y 调整能从侧面看到房间。试完点「清除临时剖切」。'
      ],
      en: [
        'Axis sliders',
        'Start with Z for a horizontal cut through a floor. Use X or Y for a side view. Clear Viewer Sections removes these temporary cuts.'
      ]
    },
    {
      box: [6, 62.5, 88, 34],
      pin: [79, 78],
      zh: [
        '按面剖切',
        '想沿斜面切开时，先捕捉模型上的面，再调偏移。看到了另一半就点翻转，结束时清除捕捉剖切。'
      ],
      en: [
        'Pick a face',
        'For an oblique section, pick a face and adjust the offset. Flip the cut to keep the other side, then clear the picked section when finished.'
      ]
    }
  ],
  'terrain-download': [
    {
      box: [5, 2.5, 89, 33],
      pin: [42, 24],
      zh: [
        '选图层',
        '只要路网就像图中这样勾选道路。需要绿地和水系时一起打开，实际内容取决于所选地点的数据。'
      ],
      en: [
        'Choose layers',
        'Leave only Roads enabled for a street network. Turn on green spaces and water when needed. Coverage depends on the site.'
      ]
    },
    {
      box: [8, 47, 82.5, 20.6],
      pin: [77, 58],
      zh: [
        '检查目标',
        '先看按钮上方的文件名。第一次做地形点「开始生成」，已有地形想补几条道路就看下一行。'
      ],
      en: [
        'Destination',
        'Check the file name above Generate. Use Generate to create terrain. To add roads to existing terrain, use the next button.'
      ]
    },
    {
      box: [8, 69, 82.5, 11],
      pin: [19, 75],
      zh: [
        '补图层',
        '只把勾选的图层加到目标文件，适合已经有地形、想补道路的情况。'
      ],
      en: [
        'Layers only',
        'Add the selected map layers to the destination file. Use this to add roads after you have created the terrain.'
      ]
    },
    {
      box: [8, 82, 82.5, 12],
      pin: [82, 88],
      zh: [
        '补建筑',
        '只缺周边建筑就点这里。使用之前回到原来的 Rhino 文件，并在地图上确认范围。'
      ],
      en: [
        'Buildings only',
        'To add surrounding buildings, return to the original Rhino document, confirm the map area and use this button.'
      ]
    }
  ]
}
