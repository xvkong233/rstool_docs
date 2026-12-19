# <span class="rstool-command-icon rstool-command-icon--heading" title="rsNurbsFacade：右键点击 rsTileQuadNurbsBlend 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/77e30eb1-caa6-5f83-ade1-aa6155d419aa.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/77e30eb1-caa6-5f83-ade1-aa6155d419aa.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsNurbsFacade · 编辑参数表皮

> [rsMenu](./rsMenu) → **表皮** → 编辑参数表皮

[← 返回命令目录](/commands/)

::: info 2.0 说明

支持参数对象持续编辑，选中后在对应属性页修改；需要普通几何时使用页面中的专用转换或分解入口。

[查看 2.0 命令变化与对照](/commands/v2)

:::

> 右键点击工具栏中的 [rsTileQuadNurbsBlend](./rsTileQuadNurbsBlend) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：已有一整面参数幕墙，想调整折板的方向，或者只换入口附近的几个单元，可以打开这个编辑器继续改。

**调用**：在 Rhino 命令行输入 `rsNurbsFacade`（打开设置窗口）

## 界面怎么用

窗口上半部管整片表皮，中间控制渐变，下半部负责局部替换和提取输入。示例展示编辑器布局，实际数量取决于选中的表皮。

<ClientShot command file="rsNurbsFacade-zh.png" alt="rsNurbsFacade · 编辑参数表皮" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选中由 [rsTileQuadNurbsBlend](./rsTileQuadNurbsBlend) 创建的参数对象，打开编辑器。
2. 整片修改用「替换单元 A」或「替换单元 B」。只改几格用「局部替换单元」，需要还原时选「局部恢复全局单元」。
3. 要在视口改几何，先点「提取内部输入供编辑」，改完点「从编辑后的输入更新」。
4. 等最新预览完成，检查是否会清除失配的局部替换，再点「应用」。

## 效果示例

![沿用折板示例的 24 块嵌板，换用凸板原型。分格保持不变，板面起伏随干扰线变化。](../assets/rsNurbsFacade/result.png)
*沿用折板示例的 24 块嵌板，换用凸板原型。分格保持不变，板面起伏随干扰线变化。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 单元方式 | Mode | 选项 | 随对象 | 单单元 / A、B 混合 | 混合需要第二单元和干扰曲线。 |
| 映射来源 | Mapping | 选项 | 随对象 | 内置编辑器 / 拾取曲线 | 使用上方控制点编辑器可以切回手动调整。 |
| 铺装方向 | Orientation | 选项 | 随对象 | 旋转、镜像、反转 Z | 检查端部、转角和开口。 |

**输出**：更新表皮对象保存的输入和造型，下次仍可继续编辑。

**备注**：需要一份普通几何又想保留参数时，在属性页用 Bake。确定不再改参数时可用 [rsNurbsFacadeExplode](./rsNurbsFacadeExplode)。
