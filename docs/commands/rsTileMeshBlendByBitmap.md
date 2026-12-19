# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTileMeshBlendByBitmap：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c0934825-8918-573f-a4f8-d9ef71c3dd77.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c0934825-8918-573f-a4f8-d9ef71c3dd77.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTileMeshBlendByBitmap · 按贴图生成网格渐变表皮

> [rsMenu](./rsMenu) → **表皮** → 按贴图生成网格渐变表皮

[← 返回命令目录](/commands/)

**功能**：把贴图的明暗分布变成表皮的几何变化。例如用一张斜条纹图，让立面上出现一排排深浅不同的肋板。

**调用**：在 Rhino 命令行输入 `rsTileMeshBlendByBitmap`（打开设置窗口）

## 界面怎么用

目标网格决定分格，带贴图的参考物体决定明暗。它们可以是两个对象，先让两者的位置对齐。 两次选同一个单元会重复铺装，A、B 不同时才展开渐变区。

<ClientShot command file="rsTileMeshBlendByBitmap-zh.png" alt="rsTileMeshBlendByBitmap · 按贴图生成网格渐变表皮" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选目标网格，再选围住原型的闭合三角形或四边形折线作为参照。
2. 选单元 A 和 B。建议复制 A 再改形做 B，保持网格顶点、面或 SubD 控制网一一对应。
3. 点「参考物体」，选择带颜色贴图的网格或 Brep。默认白色接近 A，黑色接近 B。需要对调就反转灰度。
4. 核对采样和铺装方向，检查几格转角。确定组合方式后点「应用」。

## 效果示例

![一张斜向灰度条纹图驱动 8 × 5 网格上的 40 块肋板。放大观察相邻几列的肋高变化。](../assets/rsTileMeshBlendByBitmap/result.png)
*一张斜向灰度条纹图驱动 8 × 5 网格上的 40 块肋板。放大观察相邻几列的肋高变化。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 采样方式 | Sampling | 选项 | 流动后 A 顶点 | 顶点 / 目标面中心 | 面中心让每格用同一个比例。 |
| 铺装方向 | Orientation | 选项 | 原方向 | 原方向、90°、180°、270° | 调整原型的整体方向。个别格子错向时试统一网格 UV。 |
| 组合方式 | Joining | 选项 | 不组合 | 组合网格 / 同序号面合并 | 两项互斥。要给所有单元的同一部位赋材质，可按同序号合并。 |
| 隐藏目标网格 | Hide target | 选项 | 关 | 开 / 关 | 原网格挡住预览时勾选。 |

**输出**：生成普通几何。要修改灰度分布，保留输入，调整后重新运行。

**备注**：参考物体要有可读取的贴图和正确的贴图坐标。只有图层颜色时请先指定贴图，已有顶点色可用 [rsTileMeshBlendByColor](./rsTileMeshBlendByColor)。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116754609083797&bvid=BV1SqjN6gEDP&cid=39142819268&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="rsTileMeshBlendByBitmap 按贴图生成渐变表皮教学视频"></iframe>
*rsTileMeshBlendByBitmap 按贴图生成渐变表皮教学视频*
