# <span class="rstool-command-icon rstool-command-icon--heading" title="rsArchiGrid：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/64d3e883-2e8d-5ccf-b971-50d16d557954.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/64d3e883-2e8d-5ccf-b971-50d16d557954.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsArchiGrid · 智能轴网

> [rsMenu](./rsMenu) → **建筑** → 智能轴网

[← 返回命令目录](/commands/)

**功能**：按开间和进深画建筑轴网，同时生成轴号和尺寸。局部要补一条斜轴或弧形轴，也可以单独画。

**调用**：在 Rhino 命令行输入 `rsArchiGrid`（打开设置窗口）

## 界面怎么用

左边看预览，右边逐跨添加。比如要做 **6 m、6 m、4.2 m** 三跨，在“上开”里清空原列表，依次点两次 **6**、一次 **4.2**，预览就会出现四条数字轴。

<ClientShot command file="rsArchiGrid-zh.png" alt="rsArchiGrid · 智能轴网" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在上开或下开添加开间，再到左进或右进添加进深。
2. 看左边预览。要改某一跨，选中列表中的间距并删除，再按需要添加。
3. 向下滚动检查轴号、标注间距和轴号间距。按需要勾选“自动添加分跨和总尺寸”。
4. 点“生成轴网”，到视口指定基点。只补一条轴线就选“手动直线”或“手动圆弧”。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 上开 / 下开 | Top / bottom | 选项 | 上开 3 跨，每跨 6 m |  | 控制数字轴。上下累计位置相同的轴线会合并。 |
| 左进 / 右进 | Left / right | 选项 | 左进 3 跨，每跨 6 m |  | 控制字母轴。 |
| 轴号字高 / 轴号圆直径 | Label height / bubble diameter | 长度 | 0.6 m / 0.8 m |  | 按文档单位填写。输入的是直径。 |
| 标注间距 | Dimension spacing | 长度 | 1.2 m |  | 控制轴网到分跨尺寸线、分跨到总尺寸线的距离。 |
| 轴号间距 | Bubble gap | 长度 | 1.2 m |  | 从最外侧尺寸线量到轴号圆边。没开标注时从轴网边缘量起。 |
| 手动轴号 | ManualAxisLabel | text |  |  | 留空则按 A/B/C… 与 1/2/3… 自动编号 |
| 自动标注尺寸 | AddDimensions | toggle | true |  | 是否在轴网旁生成分跨与总尺寸标注 |

**输出**：轴线、轴号圆、编号文字和可选尺寸标注。

**备注**：常用跨度按钮会直接添加一跨。手动输入时看“新间距”后面的单位，米制文件填 6，毫米制文件同样一跨填 6000。

布置完轴网，沿轴线画墙时可以把 [rsWall](./rsWall) 的绘制基线设为中心。
