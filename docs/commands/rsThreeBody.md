# <span class="rstool-command-icon rstool-command-icon--heading" title="rsThreeBody：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/1afd4c79-b6c6-51ab-bc09-8e9c6d12f0cb.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/1afd4c79-b6c6-51ab-bc09-8e9c6d12f0cb.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsThreeBody · 三体运动模拟

> 模块：趣味 / 互动娱乐

[← 返回命令目录](/commands/)

**功能**：实时预览三体引力运动（球体+轨迹+速度向量），可 Bake 轨迹为 NURBS 曲线

![rsThreeBody 模拟对话框与运行视口：右侧 Eto 窗口标题『三体运动模拟 (Three-Body)』，分三区：①初始预设（下拉=随机）②物理参数（m1=1.000 / m2=1.000 / m3=1.000 / 引力常数 G=0.8000 / 时间步 dt=0.0031 / 初速度倍率=1.200 / Z 轴扰动=0.000）③显示与模拟（显示缩放=30.00 / 球体半径=1.000 / 每帧步数=4 / 轨迹长度=2000 / ✓ 记录轨迹 / ✓ 显示速度向量）；底部状态行『预设 随机 步数 2820』；按钮区：暂停 / 重置 / Bake 轨迹 / 关闭；左侧 Rhino 视口可见三个不同颜色的球体（绿/蓝/红）正沿彩色轨迹线相互绕飞，每球带白色速度向量箭头](../assets/rsThreeBody/image1.png)
*三体运动模拟：对话框设 3 体质量 + 引力常数 G + 时间步 dt + 初速度倍率 + Z 轴扰动，实时预览三球互绕轨迹并支持 Bake 为 NURBS 曲线*

**调用**：在 Rhino 命令行输入 `rsThreeBody`（打开设置窗口）

**交互流程**：

1. 命令行输入 rsThreeBody
2. 打开三体模拟 Eto 窗口
3. 选择初始预设（8字形/等边三角形/随机）
4. 调整物理与显示参数
5. 点击 启动/暂停 实时预览
6. （可选）点击 Bake 轨迹 生成为 NURBS 曲线

**参数**：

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

**备注**：采用 RK4 积分；经典预设（8字形/等边三角形）为稳定解

步数显示模拟的实时进度。生成后请看单独的写入提示，确认轨迹已经加入模型。
