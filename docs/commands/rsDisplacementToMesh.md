# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDisplacementToMesh：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/82db1732-2b62-5c3b-b478-7080b4bd6ede.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/82db1732-2b62-5c3b-b478-7080b4bd6ede.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDisplacementToMesh · 置换贴图转网格

> [rsMenu](./rsMenu) → **网格** → 置换贴图转网格

[← 返回命令目录](/commands/)

**功能**：把材质上的灰度纹理变成真实的网格起伏。比如木纹浮雕，转到侧视图也能看出纹路的深浅。

**调用**：在 Rhino 命令行输入 `rsDisplacementToMesh`（打开设置窗口）

## 界面怎么用

基础参数决定用哪张图、凸起多高。高级参数控制细节和计算量。可以切换下方两个标签查看。

<ClientShot command file="rsDisplacementToMesh-zh.png" alt="rsDisplacementToMesh · 置换贴图转网格" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一个网格、曲面、多重曲面或 SubD。先自动读取置换或凹凸贴图，也可以手动选高度图。
2. 核对映射通道，设黑色和白色对应的高度。先用快速预览检查朝向和起伏。
3. 逐步缩小采样间距，观察纹路和面数。需要厚度时启用均匀加厚，最后点「生成最终网格」。

## 效果示例

![输入的灰度图，亮暗条纹决定高低。](../assets/rsDisplacementToMesh/image1.png)
*输入的灰度图，亮暗条纹决定高低。*

![在 Rhino 里预览横向纹路，橙色是选中的对象。](../assets/rsDisplacementToMesh/image2.jpg)
*在 Rhino 里预览横向纹路，橙色是选中的对象。*

![生成后从斜侧面检查网格的真实起伏。](../assets/rsDisplacementToMesh/image3.jpg)
*生成后从斜侧面检查网格的真实起伏。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 映射通道 | Channel | 数值 | 1 | 1–99 | 决定读取哪一组贴图坐标。 |
| 质量预设 | Quality | 选项 | 标准 | 快速、标准、精细、自定义 | 采样间距越小，通常越密。 |
| 均匀加厚 / 隐藏原物体 / 自交检查 | Thicken / hide / check intersections | 选项 | 关 / 开 / 开 | 开 / 关 | 加厚后注意凹角处是否折叠。 |
| 细化次数 / 灵敏度 | Refinement / sensitivity | 数值 | 随预设 | 0–8 / 0–1 | 自适应模式会关注灰度变化明显的区域。 |
| 焊接角度 / 平滑次数 | Weld angle / smoothing passes | 数值 | 随预设 | 0–180° / 0–100 | 过度平滑会让浮雕变浅。 |
| 最大面数 / 内存上限 | Face / memory limits | 数值 | 随预设 | 1000–50000000 / 64–32768 MB | 从小区域试起。 |

**输出**：新增带起伏的网格，默认隐藏原物体。

**备注**：生成后若渲染时起伏翻倍，检查材质是否又做了一次置换。用于打印前另外检查裸边和自交。
