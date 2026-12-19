# <span class="rstool-command-icon rstool-command-icon--heading" title="rsClothFluttering：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7a3a22da-2d90-5d9c-912e-b0875d1f43d3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7a3a22da-2d90-5d9c-912e-b0875d1f43d3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsClothFluttering · 布料风动分析

> [rsMenu](./rsMenu) → **物理模拟** → 布料风动分析

[← 返回命令目录](/commands/)

**功能**：给旗帜、帘布或遮阳布加风，观察固定位置和布面褶皱的关系。可以在摆动过程中留下一帧网格。

**调用**：在 Rhino 命令行输入 `rsClothFluttering`（打开设置窗口）

## 界面怎么用

按上方输入、中间受力与接触、底部播放和 Bake 的顺序操作。风力是模拟载荷，不能当作实际风速。

<ClientShot command file="rsClothFluttering-zh.png" alt="rsClothFluttering · 布料风动分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选布料网格和锚固点。需要碰撞时选固定物体，初始布面应在物体外。
2. 拾取风向，先试小风力，再调阵风。观察布料靠近固定物体处的间距。
3. 启动模拟，点 Bake 保存这一帧。修改网格保留比例会重置模拟。

## 效果示例

![求解示例。固定上沿三点后施加侧风，比较下缘与两侧的弯曲。](../assets/rsClothFluttering/result.png)
*求解示例。固定上沿三点后施加侧风，比较下缘与两侧的弯曲。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 风向 X | windX | double | 1 | -1 – 1（自动归一化） | 风向向量分量 |
| 风向 Y | windY | double | 0 | -1 – 1（自动归一化） | 风向向量分量 |
| 风向 Z | windZ | double | 0.2 | -1 – 1（自动归一化） | 风向向量分量 |
| 风力 | windStrength | double | 4.0 | 0 – 10000，增量 0.5，2 位小数 | 风压与飘动扰动强度 |
| 重力方向 X | gravityX | double | 0 | -1 – 1（自动归一化） | 重力方向向量分量 |
| 重力方向 Y | gravityY | double | 0 | -1 – 1（自动归一化） | 重力方向向量分量 |
| 重力方向 Z | gravityZ | double | -1 | -1 – 1（自动归一化） | 默认 -1 表示向世界 Z 负方向下落 |
| 重力大小 | gravityStrength | double | 9.8 | 0 – 10000，增量 0.5，2 位小数 | 重力加速度大小 |
| 弹力 | stiffness | double | 180.0 | 1 – 5000，增量 10，1 位小数 | 边弹簧约束强度 |
| 速度保留 | Velocity retention | 数值 | 0.940 | 0.80–0.999 | 越接近 1，惯性越强。 |
| 碰撞厚度 | collisionThickness | double | 0.03 | 0 – 100000（按模型单位） | 多块布料间最小分离距离 |
| 避让距离 | collisionAvoidance | double | 0.09 | 0 – 100000（按模型单位） | 进入该范围提前柔和推开 |
| 碰撞力度 | collisionStrength | double | 0.45 | 0 – 1，增量 0.05，2 位小数 | 碰撞/避让推开力度 |
| 碰撞范围 | Collision span | 数值 | 0 | 0–50 | 0 表示所有布片互检，1 表示相邻布片。 |
| 子步数 | Substeps | 数值 | 3 | 1–30 | 细分同一时间步，提高快速接触的稳定性。 |
| 网格保留 % | Mesh retention % | 数值 | 100 | 10–100 | 预览和输出都使用简化网格。 |
| 阵风 | Gust | 数值 | 0 | 0–1 | 控制风载变化。 |
| 抗弯曲 | Bend resistance | 数值 | 0.1 | 0–1 | 抑制折叠。 |
| 空气阻力 | Air resistance | 数值 | 6 | 0–30 | 减弱摆动。 |
| 最大伸长 % | Max stretch % | 数值 | 5 | 0–50 | 限制局部边长增加。 |
| 接触间距 | Contact gap | 数值 | 0.01 m | ≥ 0 | 按模型单位换算，0 表示贴面。 |
| 摩擦系数 | Friction | 数值 | 0.4 | 0–1 | 控制沿固定物体表面的滑动。 |

**输出**：受风与重力作用飘动的布料网格（橙色透明预览，可 Bake）

**备注**：支持多块布料相互碰撞；启动模拟后自动隐藏原始网格。

已选锚点在外部发生变化会暂停模拟。请重新选择锚点或点「移除失效点」，再继续。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116749827577150&bvid=BV16HJN6wEJt&cid=39121259158&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 布料风动分析（Cloth Fluttering）演示教学（B 站）"></iframe>
*RsTool · 布料风动分析（Cloth Fluttering）演示教学（B 站）*
