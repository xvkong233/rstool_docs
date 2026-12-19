# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSlab：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/749dba04-a410-5386-a6cc-bf3365c403cf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/749dba04-a410-5386-a6cc-bf3365c403cf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSlab · 参数楼板

> [rsMenu](./rsMenu) → **建筑** → 参数楼板

[← 返回命令目录](/commands/)

**功能**：用闭合平面轮廓向下生成参数楼板。需要楼梯洞口时，把内圈和外圈一起选上。生成以后仍可以在属性面板改厚度。

**调用**：在 Rhino 命令行输入 `rsSlab`（命令行交互）

## 界面怎么用

建好楼板后，选中它，在 Rhino 的 **属性** 面板里改 **厚度（Thickness）**。图中同时选了两块楼板，单位为米。

<ClientShot command file="rsSlab-zh.png" alt="rsSlab · 参数楼板" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 输入 rsSlab。按需要用命令行的“板厚”选项设置起始厚度。
2. 选择封闭、共面的轮廓。内外嵌套的轮廓生成带洞楼板，分开的轮廓生成独立楼板。
3. 按 Enter 生成楼板。选中楼板后，在 Rhino 属性的“楼板参数”页可继续调整厚度或洞口。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 板厚 | Thickness | 长度 | 首次 0.2 m | 不小于文档公差及 1 mm | 选择曲线时用命令行选项设置初始厚度。 |
| 已有楼板的厚度 | Thickness in Properties | 长度 | 当前楼板厚度 | 不小于 1 mm，且大于文档公差 | 在“楼板参数”中改厚度，按文档单位填写，再点“应用修改”。 |

**输出**：从封闭平面曲线沿世界 −Z 加厚生成可编辑的参数楼板，顶面保留在原轮廓位置。

**备注**：

## 生成后怎么修改厚度

1. 选中需要调整的楼板，打开 Rhino 的“属性”面板。
2. 切换到“楼板参数”，找到“厚度（Thickness）”。
3. 输入新值，点击“应用修改”。文档单位是毫米时，输入 `200` 即 200 mm。

楼板更新时保留顶面位置。多选时可输入一个厚度同时应用。单选时，“洞口”区域还可以添加洞口、替换轮廓或删除洞口。

## 曲线与后续编辑

轮廓须封闭且为平面曲线。同一楼板的外边界和洞口边界必须共面并正确嵌套。如果需要分割、布尔或交给只识别普通物体的命令，可先用 [rsSlabToGeometry](/commands/rsSlabToGeometry) 转为普通 Brep。
