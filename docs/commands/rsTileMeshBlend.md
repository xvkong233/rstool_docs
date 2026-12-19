# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTileMeshBlend：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/462c3c2a-68f2-5b33-9dac-ecc23935be39.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/462c3c2a-68f2-5b33-9dac-ecc23935be39.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTileMeshBlend · 网格铺装混接

> [rsMenu](./rsMenu) → **表皮** → 网格铺装混接

[← 返回命令目录](/commands/)

**功能**：让同一个立面单元从浅折板逐渐变成深折板。用曲线决定从哪里开始变化，再用过渡曲线控制变化快慢。

**调用**：在 Rhino 命令行输入 `rsTileMeshBlend`（打开设置窗口）

## 界面怎么用

先用表皮库看一套完整输入。自己做时，参照多边形负责定位，干扰曲线决定混合比例。 两次选同一个单元会重复铺装，A、B 不同时才展开渐变区。

<ClientShot command file="rsTileMeshBlend-zh.png" alt="rsTileMeshBlend · 网格铺装混接" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选目标网格，再选围住原型的闭合三角形或四边形折线作为参照。
2. 选单元 A 和 B。建议复制 A 再改形做 B，保持网格顶点、面或 SubD 控制网一一对应。
3. 选干扰曲线，先用直线映射看变化，再拖动图上的控制点。需要精确控制可从文档导入一条有宽度和高度的开放曲线。
4. 核对采样和铺装方向，检查几格转角。确定组合方式后点「应用」。

## 效果示例

![在 8 × 5 的网格左侧放一条干扰直线，用面中心采样和线性映射铺出 40 块折板。](../assets/rsTileMeshBlend/result.png)
*在 8 × 5 的网格左侧放一条干扰直线，用面中心采样和线性映射铺出 40 块折板。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 采样方式 | Sampling | 选项 | 流动后 A 顶点 | 顶点 / 目标面中心 | 面中心让每格用同一个比例。 |
| 铺装方向 | Orientation | 选项 | 原方向 | 原方向、90°、180°、270° | 调整原型的整体方向。个别格子错向时试统一网格 UV。 |
| 组合方式 | Joining | 选项 | 不组合 | 组合网格 / 同序号面合并 | 两项互斥。要给所有单元的同一部位赋材质，可按同序号合并。 |
| 隐藏目标网格 | Hide target | 选项 | 关 | 开 / 关 | 原网格挡住预览时勾选。 |

**输出**：默认生成可编辑的 [rsMeshFacade](./rsMeshFacade)。取消可编辑选项则输出普通网格或 SubD。

**备注**：从库里载入的示例几何会出现在模型里。取消预览后仍可用 Rhino 撤销载入。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116675823277532&bvid=BV1gTVf6SEWx&cid=38781780987&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="rsTileMeshBlend 网格铺装混接教学视频"></iframe>
*rsTileMeshBlend 网格铺装混接教学视频*
