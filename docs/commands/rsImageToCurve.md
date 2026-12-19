# <span class="rstool-command-icon rstool-command-icon--heading" title="rsImageToCurve：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0b6eff7c-3113-5a27-bcd1-50d4c039566c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0b6eff7c-3113-5a27-bcd1-50d4c039566c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsImageToCurve · 图片转曲线

> [rsMenu](./rsMenu) → **曲线** → 图片转曲线

[← 返回命令目录](/commands/)

**功能**：从图片里提取能在 Rhino 里编辑的曲线。可以把整张建筑照片变成线稿，也可以只取一个物件的轮廓，或把黑白标志描成线。

**调用**：在 Rhino 命令行输入 `rsImageToCurve`（打开设置窗口）

## 界面怎么用

左上角选图片和模式，下面的参数会跟着模式变化。黄色曲线预览在 Rhino 视口里。下图可以切换四种常用界面。

<ClientShot command file="rsImageToCurve-zh.png" alt="rsImageToCurve · 图片转曲线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「选择图片」，按用途选模式，再把目标宽度设成图形放进模型后的实际宽度。
2. 从主要轮廓开始调。杂线太多先调阈值，再按模式去掉杂点、压低纹理或过滤短线。
3. 只取一个物件时，用「区域轮廓」框住目标并留一点背景。补绿点保留分开的部分，补红点排除背景。
4. 在视口里看细节，点「生成」并指定插入点。到对应模式的图层里检查曲线。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 目标宽度 | Target width | 数值 | 100 | 0.001–1000000 | 模型中整张图的宽度。 |
| 阈值／灵敏度 | Threshold | 数值 | 随模式变化 | 0–100% | 整图线稿默认 30%，TEED 为 65%。这两种模式调高后保留的线更少。 |
| 杂点过滤 | Speckles | 数值 | 6 | 0–100 | 去掉小斑点时注意细小孔洞。 |
| 平滑角点 | Smooth corners | 数值 | 0 | 0–1.34 | 轮廓需要尖角时少加平滑。 |
| 优化 | Optimise | 数值 | 0.05 | 0–1 | 数值增大后检查细节有无丢失。 |
| 纹理抑制 | Texture suppression | 数值 | 1.8 | 0–4 | 从照片取轮廓时减少表面纹理的干扰。 |
| 最短线／补断线 | Minimum length / bridge gaps | 数值 | 整图线稿和 TEED 为 4 / 2 | 0–200 / 0–8 | 先过滤短线，小幅增加补断线，检查门窗拐角。 |
| 整图线稿精度 | Lineart resolution | 数值 | 768 px | 256–1024 px | 主要轮廓确认后再提高精度。 |
| 反色／包含边缘 | Invert / include border | 选项 | 均关闭 | 按模式显示 | 深底浅图可试反色，贴边物件注意图像外框。 |

**输出**：生成可编辑曲线。整图线稿和 TEED 还可以单独导出模型预测的线稿 PNG，调曲线阈值不会改变这张图。

**备注**：

### 七种追踪模式怎么选

- **整张效果图**。整图线稿适合看整体，学习型边缘 TEED 会保留更多结构边缘。两者都在本地运行。
- **建筑立面和色块**。建筑结构线先压低纹理再提取连续边缘，颜色边界适合找色块交界。两种模式阈值越高，保留的边越强。
- **单个物件**。区域轮廓根据颜色和边缘分区。只框选会保留最大的连通部分，灵敏度控制颜色容忍度。
- **黑白标志**。灰度填充和 VTracer 轮廓都可试，阈值决定前景的亮度上限。
