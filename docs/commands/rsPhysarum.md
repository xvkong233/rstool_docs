# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPhysarum：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b4bd2ebc-f8e4-5352-9f89-71d57de04e29.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b4bd2ebc-f8e4-5352-9f89-71d57de04e29.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPhysarum · 黏菌算法

> [rsMenu](./rsMenu) → **物理模拟** → 黏菌算法

[← 返回命令目录](/commands/)

**功能**：模拟黏菌探索空间时留下的路径。用吸引点引导分支汇合，或在平面上提取等值线，试做路网和纹样。

**调用**：在 Rhino 命令行输入 `rsPhysarum`（打开设置窗口）

## 界面怎么用

先用二维矩形试一版。下方参数可以滚动，发射源和吸引点的作用不同。

<ClientShot command file="rsPhysarum-zh.png" alt="rsPhysarum · 黏菌算法" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择二维矩形或三维盒，指定范围。按需要加入吸引点和发射源。
2. 套用预设开始模拟。等轨迹长到需要的长度，再检查生成按钮显示的轨迹估计。
3. 二维且没有发射源时可生成轨迹与等值线。三维或使用发射源时生成轨迹曲线。

## 效果示例

![二维求解的两个时刻。用相同阈值提取等值线，观察短线逐渐连接成片。](../assets/rsPhysarum/result.png)
*二维求解的两个时刻。用相同阈值提取等值线，观察短线逐渐连接成片。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 模拟模式 | Mode | list | TwoD | TwoD / ThreeD | 二维在矩形平面运行，三维在盒体体积内运行 |
| 粒子数量 | particleCount | integer | 40000 | 1000 – 100000，增量 1000 | 代理粒子数量；静态默认 LastParticleCount=40000 |
| 传感器角度 | sensorAngle | double | 30.0 | 0 – 180 (度)，增量 1，1 位小数 | 传感器相对朝向的夹角 |
| 传感器距离 | sensorDistance | double | 15.0 | 1.0 – 50.0，增量 1，1 位小数 | 传感器到粒子的距离（网格单位） |
| 旋转角度 | rotationAngle | double | 25.0 | 0 – 180 (度)，增量 1，1 位小数 | 每步朝向调整角度 |
| 移动距离 | moveDistance | double | 1.0 | 0.1 – 5.0，增量 0.1，2 位小数 | 每步前进距离（网格单位） |
| 沉积量 | depositAmount | double | 5.0 | 0.1 – 20.0，增量 0.5，2 位小数 | 每步在当前位置沉积的轨迹值 |
| 衰减系数 | decay | double | 0.94 | 0.5 – 0.99，增量 0.01，3 位小数 | 轨迹场每步衰减（1=不衰减） |
| 网格分辨率 | gridResolution | integer | 200 | 64 – 400，增量 16 | 2D 平面边 / 3D X/Y 边单元数 |
| Z 分辨率 | zResolution | integer | 48 | 16 – 96，增量 8 | 仅 3D 模式的 Z 方向分辨率（体积 O(res³)） |
| 等值阈值 | contourLevel | double | 0.35 | 0.0 – 1.0，增量 0.05，2 位小数 | 控制二维无发射源模式下生成等值线的阈值。 |
| 每帧步数 | stepsPerFrame | integer | 2 | 1 – 20 | 每次界面刷新推进的求解步数 |
| 吸引半径 | attractorRadius | double | 8.0 | 0.0 – 50.0，增量 1，1 位小数 | 吸引点注入轨迹的网格半径 |
| 吸引强度 | attractorStrength | double | 4.0 | 0.5 – 10.0，增量 0.5，2 位小数 | 相对背景轨迹峰值的倍率（>1 吸引粒子聚集） |
| 穿梭系数 | teleportFactor | double | 0.2 | 0.0 – 1.0，增量 0.05，2 位小数 | 到达吸引点后传送到其它吸引点的触发半径比例；0=不穿梭 |
| 轨迹历史点 | pathHistoryPoints | integer | 1200 | 50 – 10000，增量 100 | 每个代表粒子保留的最近轨迹点数 |
| 探索步数 | explorationSteps | integer | 300 | 0 – 2000，增量 50 | 发射源模式起始全向自由扩散步数，之后启用吸引与竞争 |

**输出**：在平面或三维范围模拟黏菌生长，提取代表粒子的轨迹曲线。

**备注**：轨迹过短时多运行几步。等值线取决于生成时的场分布和阈值，可能为空。
