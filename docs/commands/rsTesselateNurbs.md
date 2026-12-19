# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTesselateNurbs：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a28e9b5a-5752-5480-898a-f87aa49515cc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a28e9b5a-5752-5480-898a-f87aa49515cc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTesselateNurbs · NURBS表皮细分

> [rsMenu](./rsMenu) → **表皮** → NURBS表皮细分

[← 返回命令目录](/commands/)

**功能**：把整张曲面分成可以单独使用的嵌板。做幕墙时先定分格和密度，再把窗框、百叶等原型铺到这些面上。

**调用**：在 Rhino 命令行输入 `rsTesselateNurbs`（打开设置窗口）

## 界面怎么用

从矩形开始试 U、V 两个方向，再换成菱形或错缝砖。外沿可能出现半格，实际块数要看预览。

<ClientShot command file="rsTesselateNurbs-zh.png" alt="rsTesselateNurbs · NURBS表皮细分" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「选取基础面」，选择一张曲面或多重曲面。
2. 切换划分方式，分别调整 U、V 等分数。分格方向反了就勾选「交换 UV」。
3. 在曲面接缝和外缘放大检查。选择是否隐藏基础面，再点「应用」。

## 效果示例

![用菱形划分一张起伏曲面，U 设为 6、V 设为 4。连同边界收口，本例得到 59 块。不同颜色用来区分嵌板。](../assets/rsTesselateNurbs/result.png)
*用菱形划分一张起伏曲面，U 设为 6、V 设为 4。连同边界收口，本例得到 59 块。不同颜色用来区分嵌板。*

![矩形划分预览](../assets/rsTesselateNurbs/image1.png)
*同一工具采用矩形划分时，10 × 10 的预览效果。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 划分方式 | Pattern | 选项 | 矩形 | 12 种图案 | 还有三角形、六边形、人字纹、八边形方格等。 |
| U / V 等分数 | U / V divisions | 数值 | 首次 10 × 10 | 各 1–999 | 曲面参数等分后，实际边长未必一致。 |

**输出**：新建分格后的曲面嵌板。

**备注**：四边嵌板可继续用 [rsTileQuadNurbsBlend](./rsTileQuadNurbsBlend) 铺装。需要按角点做网格，用 [rsConvertToMeshPanel](./rsConvertToMeshPanel)。
