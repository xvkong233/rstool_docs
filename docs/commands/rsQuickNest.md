# <span class="rstool-command-icon rstool-command-icon--heading" title="rsQuickNest：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7f63dca7-e630-5034-a0ee-c6922a8d4346.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7f63dca7-e630-5034-a0ee-c6922a8d4346.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsQuickNest · 快速排料

> [rsMenu](./rsMenu) → **出图** → 快速排料

[← 返回命令目录](/commands/)

**功能**：把要切割的平面零件试排到指定尺寸的板材上，先检查用板数量和零件间距，再生成排料图。

**调用**：在 Rhino 命令行输入 `rsQuickNest`（打开设置窗口）

## 界面怎么用

例如用 2440 × 1220 mm 板材切割模型，先确认上方的模型单位，再看零件间距和允许旋转。板材有纹理方向时，建议先关掉旋转试排。

<ClientShot command file="rsQuickNest-zh.png" alt="rsQuickNest · 快速排料" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点“选择物体”，选择闭合平面曲线、平面零件或共面群组。
2. 设置单张板材的尺寸、零件间距和排序。允许转动零件时再设旋转步长。
3. 点“计算 / 更新预览”。改过参数后重新计算，确认排布后再点“生成”。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 板材宽度 | Width | double | 2440 (毫米换算到模型单位) | > 0 | 默认 2440mm；按文档单位缩放 |
| 板材高度 | Height | double | 1220 (毫米换算到模型单位) | > 0 | 默认 1220mm；按文档单位缩放 |
| 零件间距 | Gap | double | 10 (毫米换算到模型单位) | ≥ 0 | 默认 10mm |
| 板材间距 | SheetGap | double | 100 (毫米换算到模型单位) | ≥ 0 | 默认 100mm |
| 编号最大高度 | LabelHeight | double | 50 (毫米换算到模型单位) | > 0 | 默认 50mm |
| 排序依据 | SortMode | list | Area (面积) | Area/X/Y/Z/PickOrder (面积/X/Y/Z/选择顺序) |  |
| 降序排序 | SortDescending | toggle | true |  |  |
| 允许旋转 | AllowRotate | toggle | true |  |  |
| 旋转步长 | Rotation step | 角度 | 15° | 1–90° | 只在允许旋转时生效。 |
| 绘制板材边框 | DrawSheet | toggle | true |  |  |

**输出**：排料结果：零件 Brep/曲线置于板材、板材边框曲线、编号标签曲线 (图层 rsQuickNest_Sheets / rsQuickNest_Labels)

**备注**：基于 OpenNest (Clipper2)；输入需为闭合平面曲线/平面 Brep/Surface/平面 Mesh 或共面群组；输出估算利用率

改动板宽、间距等排料条件后请重新计算，旧预览不能直接生成。关闭允许旋转后，旋转步长也会停用。
