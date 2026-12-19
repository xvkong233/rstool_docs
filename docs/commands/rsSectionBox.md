# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSectionBox：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0672251e-b70d-524a-a184-1bf5a26464a2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0672251e-b70d-524a-a184-1bf5a26464a2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSectionBox · 剖切框

> [rsMenu](./rsMenu) → **辅助** → 剖切框

[← 返回命令目录](/commands/)

**功能**：用一个可调整的盒子查看建筑局部，也可以挖开一角看内部空间。创建后选中主控盒，在属性里改范围、尺寸和切面。

**调用**：在 Rhino 命令行输入 `rsSectionBox`（命令行交互）

## 界面怎么用

下图是创建剖切盒后选中它看到的属性页。创建时先按命令行提示定底面和高度。

<ClientShot command file="rsSectionBox-zh.png" alt="rsSectionBox · 剖切框" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在模型视口或已激活的布局细部视口中运行 rsSectionBox。用 Mode 选择保留盒内或挖除盒内。
2. 在工作平面拾取底面对角，或用“3Point”定底面方向，再沿底面法向拾取高度。
3. 确认后检查剖切。选中主控盒，可在“剖切盒参数”中调整尺寸、范围、填充及启用状态。

## 效果示例

![三维剖切盒显示曲面屋顶与内部楼梯](../assets/rsSectionBox/image1.png)
*保留盒内模式示例。视口隐藏盒外部分，便于查看屋顶、楼梯等盒内几何。*

![左图保留盒内的两层，右图关闭剖切后重新显示全部楼层。](../assets/rsSectionBox/example.svg)
*左图保留盒内的两层，右图关闭剖切后重新显示全部楼层。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 剖切方式 | Mode | 选项 |  | 保留盒内、挖除盒内 | 看局部构造时保留盒内。想从外部看建筑内部时，挖除盒内。 |
| 三点定向 | 3Point | 选项 |  |  | 底面需要顺着斜墙时，用三点指定底面的朝向和范围。 |
| 排除对象 | Exclude objects | 选项 |  |  | 在主控盒属性的「目标」中指定需要完整显示的对象。 |

**输出**：一个可移动、旋转、缩放的剖切盒。模型几何保留，剖切影响相关视口显示。

**备注**：

## 让指定对象保持完整显示

选中当前盒，到属性的“剖切盒参数”，在“目标”选择“排除对象”。拾取对象并应用。排除名单随 3dm 保存，只作用于这一个盒。块按整个实例选取。

两种模式都可用 [rsSectionBoxToggle](/commands/rsSectionBoxToggle) 开关。需要用原生 Make2D 读取剖切结果时，使用保留盒内模式。
