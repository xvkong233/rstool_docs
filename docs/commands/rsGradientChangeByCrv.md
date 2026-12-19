# <span class="rstool-command-icon rstool-command-icon--heading" title="rsGradientChangeByCrv：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d210a791-fb38-5e23-b5a0-0a504fcb36d2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d210a791-fb38-5e23-b5a0-0a504fcb36d2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsGradientChangeByCrv · 沿曲线渐变变换

> [rsMenu](./rsMenu) → **变动** → 沿曲线渐变变换

[← 返回命令目录](/commands/)

**功能**：用干扰曲线控制一排百叶从哪里开始转、转到多大。也可以按距离逐渐改变物体的大小和位置。

**调用**：在 Rhino 命令行输入 `rsGradientChangeByCrv`（打开设置窗口）

## 界面怎么用

先选物体和干扰曲线，再到 **旋转** 等页签设近端和远端的效果。下图是 **趋势** 页，曲线越陡的地方，变化越集中。

<ClientShot command file="rsGradientChangeByCrv-zh.png" alt="rsGradientChangeByCrv · 沿曲线渐变变换" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点“选择待变换物体”选择一排百叶，再点“选择干扰曲线”选一条斜线。
2. 在旋转页启用旋转，选择转轴。近端先试 0°，远端试 60°。只看旋转时，关掉缩放和移动。
3. 切到趋势页，在中间加点并拖动，观察哪一段百叶变化最明显。
4. 检查预览，按需要勾选隐藏原始物体，再点确认变换。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 缩放 | Scale | 选项 |  | 0.001–1000 | 近端和远端可以分别设置比例。1 表示原尺寸。 |
| 旋转 | Rotation | 选项 |  |  | 先选旋转轴，再设置两端的角度。 |
| 移动 | Move | 选项 |  |  | 确定移动方向，再调整近端和远端的距离。 |
| 扰动 | Jitter | 选项 |  | 0–100 | 先调好整体趋势，再加扰动。固定随机种子有助于对比不同强度。 |
| 趋势 | Trend | 选项 |  |  | 横轴从近到远，纵轴控制近端值与远端值的混合比例。 |

**输出**：按距离变换后的物体。

**备注**：距离从物体包围盒中心量到最近的干扰曲线。如果只需要按距离挑选物体，用 [rsGradientSelcectByCrv](./rsGradientSelcectByCrv)。
