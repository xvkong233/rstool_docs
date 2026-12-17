# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ABC Timeline：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/AbcTimeline_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ABC Timeline · 动画时间轴

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在 Grasshopper 中按帧预览动画，也可以配合 Mesh ABC，把每一帧重新求解得到的网格写入 Alembic。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 设置 Start Frame、End Frame 和 Frame Rate。想先看其中一帧，可以把整数滑块接到 Preview Frame。
3. 用 Frame 或 Fraction 驱动动画定义，右键运算器选「播放预览」，逐帧查看模型。
4. 导出时，把时间轴的 Frame 或 Fraction 同时直连 Mesh ABC 的 Frame 输入，把建模链输出的网格接到 Frames，再在时间轴上选「播放并导出 ABC」。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Start Frame | Start Frame | 整数 | 0 |  | 动画的第一帧。 |
| End Frame | End Frame | 整数 | 60 |  | 动画的最后一帧，包含该帧。 |
| Preview Frame | Preview Frame | 整数 | 起始帧 |  | 可接滑块预览指定帧，默认预览起始帧。 |
| Frame Rate | Frame Rate | 数值 | 30 | > 0 | 播放和导出的帧率，单位为帧／秒。 |

时间轴包含 End Frame。可随时从右键菜单选「取消播放」。配套导出组件见 [Export Mesh Alembic](./export-mesh-alembic)。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Frame | Frame | 整数 | 当前帧号。导出时直接接到 Mesh ABC 的 Frame 输入。 |
| Fraction | Fraction | 数值 | 从起始帧到结束帧的进度，范围 0 到 1。 |
