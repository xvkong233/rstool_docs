# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTileQuadNurbsBlend：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/77e30eb1-caa6-5f83-ade1-aa6155d419aa.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/77e30eb1-caa6-5f83-ade1-aa6155d419aa.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTileQuadNurbsBlend · Nurbs渐变表皮生成

> [rsMenu](./rsMenu) → **表皮** → Nurbs渐变表皮生成

[← 返回命令目录](/commands/)

**功能**：把一块做好的折板或百叶铺到一组四边曲面上。既能重复使用一种单元，也能让两种单元随位置逐渐过渡。

**调用**：在 Rhino 命令行输入 `rsTileQuadNurbsBlend`（打开设置窗口）

## 界面怎么用

先分清两种面。嵌板曲面决定铺到哪里，流动基面是原型放置时的参照面。单元 A 和 B 需要和同一张基面对齐。

<ClientShot command file="rsTileQuadNurbsBlend-zh.png" alt="rsTileQuadNurbsBlend · Nurbs渐变表皮生成" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 可先用「表皮库」载入示例。自己建模时，先选择目标嵌板，再选择流动基面。
2. 选 A，重复选 A 就能铺满。要做渐变，选结构对应的另一单元 B，并指定干扰曲线。
3. 看预览调整方向和镜像。混合时在过渡曲线上加点，观察立面的变化节奏。
4. 点「应用」。需要修改时选中生成的对象，打开属性面板或运行 [rsNurbsFacade](./rsNurbsFacade)。

## 效果示例

![对 24 块四边嵌板使用折板预设和一条干扰线，按嵌板中心采样。注意每列的折角变化。](../assets/rsTileQuadNurbsBlend/result.png)
*对 24 块四边嵌板使用折板预设和一条干扰线，按嵌板中心采样。注意每列的折角变化。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 采样方式 | Sampling | 选项 | 流动后 A 单元采样 | 流动后采样 / 嵌板中心 | 中心采样给同一块板统一的混合比例。 |
| 铺装方向 / 镜像 | Direction / mirror | 选项 | 原方向 / 关闭 | 每次转 90°，镜像 U 或 V | 前后凸出反了就试反转 Z。 |
| 隐藏嵌板 / 同序号面分组 | Hide panels / group by face index | 选项 | 关 / 关 | 开 / 关 | 可隐藏原嵌板，或将不同构件上序号相同的面分组。 |

**输出**：默认生成可编辑的参数表皮。取消勾选会输出普通单元。

**备注**：A 和 B 应使用相同类型、相互对应的几何。用一份原型的副本改形最方便。加载库示例后，取消预览仍会保留已载入的输入。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116084611026973&bvid=BV16aZCBYETP&cid=36119186485&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · NURBS 渐变表皮生成（Tile Quad Nurbs Blend）演示教学（B 站）"></iframe>
*RsTool · NURBS 渐变表皮生成（Tile Quad Nurbs Blend）演示教学（B 站）*
