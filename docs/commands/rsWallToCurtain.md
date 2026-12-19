# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWallToCurtain：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/dc86e86b-995d-5486-ad5d-25089e7afabe.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/dc86e86b-995d-5486-ad5d-25089e7afabe.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWallToCurtain · 墙体转幕墙

> [rsMenu](./rsMenu) → **建筑** → 墙体转幕墙

[← 返回命令目录](/commands/)

**功能**：将同维度智能墙批量转换为参数幕墙，保留基线、对象身份与用户属性，三维各墙保留原高度和底标高。

**调用**：在 Rhino 命令行输入 `rsWallToCurtain`（打开设置窗口）

## 界面怎么用

把已画好的墙改成玻璃幕墙时，不用重画基线。图中是三维墙的转换设置，原墙各自的高度和底标高会保留。

<ClientShot command file="rsWallToCurtain-zh.png" alt="rsWallToCurtain · 墙体转幕墙" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 输入 rsWallToCurtain，多选同维度墙体并回车。
2. 在幕墙窗口调整对应二维／三维的分格与截面；三维高度和底标高沿用每堵原墙。
3. 点击“转换为幕墙”，之后可在属性面板继续修改。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 二维竖梃间距 | Spacing | double | 1200 mm | 正值 | 控制平面竖梃沿路径的间隔。 |
| 二维竖梃／玻璃夹 | Mullions2D | group | 宽40 / 深200 / 玻璃夹30 mm | 须能容纳当前路径与间距 | 玻璃位置可选外侧、居中或内侧，默认外侧。 |
| 三维分格 | 3D grid | 选项 |  | 固定间距 / 逐段间隔 / 按数量 | 按数量时填内分格线数。要四列玻璃就设三条内部竖线。 |
| 三维截面／外框／玻璃 | Sections3D | group | 横竖挺与外框50×100 mm；玻璃12 mm | 截面须大于容差且能容纳净格 | 分别控制正面宽度或高度与进深。 |
| 幕墙样式 | Curtain wall style | 选项 |  | 明框 / 隐框 / 横明竖隐 / 竖明横隐 / 点支式 | 先选样式，再调相应的框料或点支式夹具。 |

**输出**：与源维度相同的参数幕墙。

**备注**：尺寸按当前 Rhino 文档单位显示；下列 mm、m 是等效物理尺寸示例。

带门窗、电梯或自由洞口的墙会拒绝转换，需要先处理这些关联；不会静默删除原墙或洞口。转换保留 GUID，可一次撤销。此入口不提供幕墙反转墙体。

## 分格怎么选

- **固定间距** 适合重复的标准开间。先检查末端余量，再调排列方向。
- **逐段间隔** 适合入口较宽、两侧较窄的立面。
- **按数量** 适合只知道要分几列的情况。玻璃净距不足时，可以减少分格线或缩小截面。
