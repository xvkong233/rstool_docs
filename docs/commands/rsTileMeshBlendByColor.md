# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTileMeshBlendByColor：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/ff29ba89-dac7-5544-9c86-28be8aadc14f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/ff29ba89-dac7-5544-9c86-28be8aadc14f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTileMeshBlendByColor · 按网格颜色生成网格渐变表皮

> [rsMenu](./rsMenu) → **表皮** → 按网格颜色生成网格渐变表皮

[← 返回命令目录](/commands/)

**功能**：把网格上的黑白笔触变成表皮的起伏。想让入口附近的板更凸，就把那一带刷深，再让深色对应凸起较大的单元。

**调用**：在 Rhino 命令行输入 `rsTileMeshBlendByColor`（打开设置窗口）

## 界面怎么用

颜色来自目标网格的顶点。切到下方「颜色过渡」看绘制入口、采样方式和反转选项。 两次选同一个单元会重复铺装，A、B 不同时才展开渐变区。

<ClientShot command file="rsTileMeshBlendByColor-zh.png" alt="rsTileMeshBlendByColor · 按网格颜色生成网格渐变表皮" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选目标网格，再选围住原型的闭合三角形或四边形折线作为参照。
2. 选单元 A 和 B。建议复制 A 再改形做 B，保持网格顶点、面或 SubD 控制网一一对应。
3. 点「启动网格颜色绘制」使用 [rsMeshColorPaint](./rsMeshColorPaint)。白色接近 A，黑色接近 B，灰色取中间形态。
4. 核对采样和铺装方向，检查几格转角。确定组合方式后点「应用」。

## 效果示例

![目标网格从左到右由黑变白。按面中心采样，40 个凸板从左边较鼓逐渐过渡到右边较平。](../assets/rsTileMeshBlendByColor/result.png)
*目标网格从左到右由黑变白。按面中心采样，40 个凸板从左边较鼓逐渐过渡到右边较平。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 采样方式 | Sampling | 选项 | 流动后 A 顶点 | 顶点 / 目标面中心 | 面中心让每格用同一个比例。 |
| 铺装方向 | Orientation | 选项 | 原方向 | 原方向、90°、180°、270° | 调整原型的整体方向。个别格子错向时试统一网格 UV。 |
| 组合方式 | Joining | 选项 | 不组合 | 组合网格 / 同序号面合并 | 两项互斥。要给所有单元的同一部位赋材质，可按同序号合并。 |
| 隐藏目标网格 | Hide target | 选项 | 关 | 开 / 关 | 原网格挡住预览时勾选。 |

**输出**：默认生成可编辑的 [rsMeshFacade](./rsMeshFacade)。取消可编辑选项则输出普通网格或 SubD。

**备注**：没涂色的网格按白色处理。结果全像 A 时，先看目标网格是否有顶点色，再检查黑白反转。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116675823277532&bvid=BV1gTVf6SEWx&cid=38781780987&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 按颜色生成渐变表皮（Tile Mesh Blend By Color）演示教学（B 站）"></iframe>
*RsTool · 按颜色生成渐变表皮（Tile Mesh Blend By Color）演示教学（B 站）*
