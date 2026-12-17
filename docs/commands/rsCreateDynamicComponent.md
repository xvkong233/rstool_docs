# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCreateDynamicComponent：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/634b8d4b-4d24-553a-a675-68a6018890d0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/634b8d4b-4d24-553a-a675-68a6018890d0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCreateDynamicComponent · 创建动态组件

> 模块：动态组件 / 创建

[← 返回命令目录](/commands/)

**功能**：在模型中生成动态组件实例（块参照），并自动打开“动态组件”面板，可在节点树中编辑参数、绑定和位置关系。

**调用**：在 Rhino 命令行输入 `rsCreateDynamicComponent`（命令行交互）

**交互流程**：

1. 若当前没有选中对象，命令行提示选择要创建为动态组件的对象（支持 Rhino 组整体作为一个节点，原有块实例按整体保留）。
2. 命令行提示指定动态组件原点，可用鼠标拾取，或按 Enter 采用默认原点（选中对象包围盒最小角）。
3. 确认后生成动态组件（可通过 Rhino 撤销 Ctrl+Z 回退）。
4. 自动打开「动态组件」面板，在节点树中编辑参数、绑定与位置关系。

**备注**：

## 动态图块素材库

可以直接下载现成的 [动态图块素材库（百度网盘）](https://pan.baidu.com/s/5_tgykYbh9xkF08OD11ZPkw)，按自己的项目需要使用素材、调整组件参数，也可以参考素材中的结构和参数设置来制作自己的动态图块。

如果是第一次使用动态组件，建议先阅读 [动态组件入门指南](/commands/rsDynamicComponentGuide)。

## 入门要点

入门要点（详见 rsDynamicComponentGuide 入门指南）：①两种创建方式——普通几何一体化（一扇门、柜体等不单独复用的零件）与动态组件装配（门框/门扇/五金等需独立复用构件，先分别做成动态组件再一起创建外层装配体）；②五步完成：命名摆位→选中运行命令→选 CPlane 方向并指定原点→在节点树确认蓝框与“组件身份”后设参数/绑定→预览无误后“保存模板”；③$参数名 表示参数，Parent 为父节点、Root 为根节点，先定驱动者再让其他节点单向跟随，避免互相引用；④单独选中组件后用 Rhino Scale/Gumball 缩放，可自动写回尺寸参数（模板默认值不变），镜像/剪切/零比例/缩放复制不写回；⑤公式可直接用 20mm/5cm/1.2m，角度默认用度；⑥保存模板形成一条 Rhino 撤销记录，撤销会同步恢复模板与所有实例。

从零练习可用 [创建全部样例](./rsCreateDynamicComponentSamples)。已有 DWG 动态块时，试试 [导入 DWG 动态块](./rsImportDynamicDwg)。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117128455790433&bvid=BV1sQ8A6FECp&cid=41104969276&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 是的！Rhino也有动态组件了！（B 站）"></iframe>
*RsTool · 是的！Rhino也有动态组件了！（B 站）*
