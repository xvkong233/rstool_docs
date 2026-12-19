# <span class="rstool-command-icon rstool-command-icon--heading" title="rsThreeBody：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/1afd4c79-b6c6-51ab-bc09-8e9c6d12f0cb.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/1afd4c79-b6c6-51ab-bc09-8e9c6d12f0cb.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsThreeBody · 三体运动模拟

> [rsMenu](./rsMenu) → **趣味** → 三体运动模拟

[← 返回命令目录](/commands/)

**功能**：让三个天体在引力作用下运动，把喜欢的一段轨迹留成 Rhino 曲线。

**调用**：在 Rhino 命令行输入 `rsThreeBody`（打开设置窗口）

## 界面怎么用

先用 8 字形跑一圈。切到「显示与轨迹」调整轨迹长度，想保留时点 Bake 轨迹。

<ClientShot command file="rsThreeBody-zh.png" alt="rsThreeBody · 三体运动模拟" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选预设，点启动模拟。暂停后可以仔细观察轨迹和速度方向。
2. 修改初速度或 Z 轴扰动后点重置，再启动。
3. 想保留轨迹，开启记录，运行一段时间后点 Bake 轨迹。

## 效果示例

![8 字形预设。同一次模拟从第 180 步推进到第 700 步，三条轨迹逐渐连成完整的 8 字。](../assets/rsThreeBody/result.png)
*8 字形预设。同一次模拟从第 180 步推进到第 700 步，三条轨迹逐渐连成完整的 8 字。*

![rsThreeBody 模拟对话框与运行视口：右侧 Eto 窗口标题『三体运动模拟 (Three-Body)』，分三区：①初始预设（下拉=随机）②物理参数（m1=1.000 / m2=1.000 / m3=1.000 / 引力常数 G=0.8000 / 时间步 dt=0.0031 / 初速度倍率=1.200 / Z 轴扰动=0.000）③显示与模拟（显示缩放=30.00 / 球体半径=1.000 / 每帧步数=4 / 轨迹长度=2000 / ✓ 记录轨迹 / ✓ 显示速度向量）；底部状态行『预设 随机 步数 2820』；按钮区：暂停 / 重置 / Bake 轨迹 / 关闭；左侧 Rhino 视口可见三个不同颜色的球体（绿/蓝/红）正沿彩色轨迹线相互绕飞，每球带白色速度向量箭头](../assets/rsThreeBody/image1.png)
*三体运动模拟：对话框设 3 体质量 + 引力常数 G + 时间步 dt + 初速度倍率 + Z 轴扰动，实时预览三球互绕轨迹并支持 Bake 为 NURBS 曲线*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 质量 m1 | Mass1 | double | 1.0 | 0.01~10000 | 体1质量 |
| 质量 m2 | Mass2 | double | 1.0 | 0.01~10000 | 体2质量 |
| 质量 m3 | Mass3 | double | 1.0 | 0.01~10000 | 体3质量 |
| 引力常数 G | Gravity | double | 1.0 | 0.0~1000 | 引力常数 |
| 时间步 dt | TimeStep | double | 0.005 | 0.0001~0.5 | 积分步长，越小越稳定 |
| 初速度倍率 | VelocityScale | double | 1.0 | 0.0~5.0 | 初速度缩放，1.0=经典解 |
| Z 轴扰动 | ZPerturbation | double | 0.0 | 0.0~2.0 | >0 进入三维混沌 |
| 显示缩放 | DisplayScale | double | 30.0 | 0.1~10000 | 纯显示倍率，不影响物理 |
| 球体半径 | BodyRadius | double | 1.0（按模型单位缩放） | 0.01~1000 | 预览球体显示半径 |
| 每帧步数 | StepsPerFrame | integer | 4 | 1~50 | 每帧推进的物理步数 |
| 轨迹长度 | TrailLength | integer | 2000 | 10~50000 | 每体保留轨迹点数 |
| 记录轨迹 | RecordTrails | toggle | true | 开/关 | 是否记录并可 Bake 轨迹 |
| 显示速度向量 | ShowVelocity | toggle | true | 开/关 | 是否绘制速度方向箭头 |
| 初始预设 | Preset | list | Figure8 | Figure8/Lagrange/Random | 初始条件预设 |

**输出**：将记录的轨迹写成 NURBS 曲线。

**备注**：切换预设会暂停并重置模拟。预览本身不会创建对象。
