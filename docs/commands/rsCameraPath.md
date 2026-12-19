# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCameraPath：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e8178925-a13a-5f2d-9bd2-845f810a94cb.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e8178925-a13a-5f2d-9bd2-845f810a94cb.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCameraPath · 相机路径动画

> [rsMenu](./rsMenu) → **视角** → 相机路径动画

[← 返回命令目录](/commands/)

**功能**：把沿途几个视角串成一段漫游。可以先播放检查运镜，最后导出连续 PNG 图片，或在模型中生成相机路线。

**调用**：在 Rhino 命令行输入 `rsCameraPath`（打开设置窗口）

## 界面怎么用

示例录入了入口、庭院和门厅三个机位。点击列表里的帧可以管理播放顺序。

<ClientShot command file="rsCameraPath-zh.png" alt="rsCameraPath · 相机路径动画" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 建一个片段，调好起始视角后点「记录当前画面」。
2. 换到下一个机位再记录。恢复关键帧检查构图，需要修正就更新该帧。
3. 设时长和导出帧率，预览后导出图片序列。保存模型以保留片段。

## 效果示例

![示意图。由 A、B、C 三个机位组织漫游路线。](../assets/rsCameraPath/example.svg)
*示意图。由 A、B、C 三个机位组织漫游路线。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 时长(秒) | Duration | double | 5.0 | 0.5 – 600 | NumericStepper 增量 0.5；CameraClip.Duration 默认 5.0 |
| 循环 | Loop | toggle | false |  |  |
| 导出帧率 | ExportFps | integer | 30 | 1 – 120 | NumericStepper 整数，增量 1 |

**输出**：相机路径曲线与目标路径曲线、关键帧点；或导出动画帧 PNG 序列

**备注**：需要后期剪辑时，把同一片段导出的 PNG 按顺序导入剪辑软件。
