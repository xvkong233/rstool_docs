# <span class="rstool-command-icon rstool-command-icon--heading" title="rsImageToCurve：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0b6eff7c-3113-5a27-bcd1-50d4c039566c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0b6eff7c-3113-5a27-bcd1-50d4c039566c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsImageToCurve · 图片转曲线

> 模块：几何 / 曲线

[← 返回命令目录](/commands/)

**功能**：从图片提取可编辑曲线。可追踪整张建筑线稿，也能只抠出局部轮廓。

**调用**：在 Rhino 命令行输入 `rsImageToCurve`（打开设置窗口）

**交互流程**：

1. 先选图。黑白图案试灰度填充或 VTracer，立面照片先试建筑结构线，局部物件用区域轮廓。
2. 用区域轮廓时，框住物体并留一点背景。绿点保留、红点排除。需要整图线稿时，可用本地运行的 Lineart 或 TEED。
3. 看黄色预览，调阈值、杂点和目标宽度。点「生成」后指定插入点，曲线会写到对应模式的图层。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 追踪模式 | Trace mode | 选项 |  | 灰度填充 / 颜色边界 / VTracer / 建筑结构线 / 区域轮廓 / 整图线稿 / TEED | 按图像内容选择模式。不同模式显示的设置会变化。 |
| 阈值与灵敏度 | Threshold | 选项 |  |  | 结构线和颜色边界控制保留的边缘强度，区域模式调颜色容差，灰度和 VTracer 调亮度上限。 |
| 杂点过滤 | Speckles | double | 2 | 0-100 | 过滤小面积噪点(0-100)，数值越大忽略的细碎区域越多 |
| 平滑角点 | SmoothCorners | double | 1.0 | 0.00-1.34 | 角点平滑强度，数值越大转角越圆滑 |
| 优化 | Optimize | double | 0.20 | 0.00-1.00 | 曲线简化程度，数值越大控制点越少 |
| 反色 | Invert | toggle | false |  | 反转前景/背景选择 |
| 包含边缘 | IncludeBorder | toggle | true |  | 是否保留贴着图像边缘的轮廓 |
| 目标宽度 | TargetWidth | double | 100.0 | 0.001-1000000.0 | 生成曲线在 Rhino 中的目标宽度(模型单位) |
| 纹理抑制 | Texture suppression | 选项 |  |  | 在建筑结构线或区域模式中减少材质纹理的干扰。 |
| 最短线与补断线 | Min length and gap | 选项 |  |  | 用于去除碎线、连接局部断口，过强会丢掉窗格等细节。 |
| 整图线稿精度 | Lineart resolution | 选项 |  | 256–1024 px | 按最长边控制处理尺寸，保持图像比例。 |

**备注**：Lineart 和 TEED 可另外导出原始线稿 PNG。提高曲线阈值只会减少提取的线，不会改变这张 PNG。保存失败时可以保留轮廓并另存为。
