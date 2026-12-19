# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairRailing：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/83bc5c14-49cd-50a3-9016-10832cd75405.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/83bc5c14-49cd-50a3-9016-10832cd75405.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairRailing · 添加楼梯扶手

> [rsMenu](./rsMenu) → **建筑** → 添加楼梯扶手

[← 返回命令目录](/commands/)

**功能**：在三维参数楼梯上生成可独立编辑、随楼梯变形的扶手。

**调用**：在 Rhino 命令行输入 `rsStairRailing`（打开设置窗口）

## 界面怎么用

选中一部三维参数楼梯，再选择左侧、右侧或双侧。**生成独立扶手会同时关闭楼梯两侧的内置扶手**，如果两边都要保留，请选双侧。

<ClientShot command file="rsStairRailing-zh.png" alt="rsStairRailing · 添加楼梯扶手" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一部三维参数楼梯。
2. 在面板选择左侧、右侧或两侧，再设置需要的栏杆样式、尺寸和构件。
3. 点“生成”确认。选中独立扶手可以在属性面板继续编辑。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 布置侧 | Side | 选项 | 双侧 | 左侧、右侧、双侧 | 选择单侧时，另一侧不会保留内置扶手。 |
| 样式与尺寸 | Style and dimensions | 选项 |  |  | 先选栏杆样式，再按楼梯尺寸调整高度和构件。 |

**输出**：生成独立的关联扶手，同时关闭楼梯两侧的内置扶手。

**备注**：生成的扶手可以单独选中并修改。普通楼梯 Brep 没有关联数据，沿自定义路径布置时可用 [rsRailing](./rsRailing)。
