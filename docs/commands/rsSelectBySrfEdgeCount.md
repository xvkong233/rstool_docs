# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectBySrfEdgeCount：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e0c68135-5032-5a0d-aefe-759c435815ca.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e0c68135-5032-5a0d-aefe-759c435815ca.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectBySrfEdgeCount · 按曲面边数选择

> [rsMenu](./rsMenu) → **选择** → 按曲面边数选择

[← 返回命令目录](/commands/)

**功能**：从一批曲面中挑出有指定数量裸边的对象。比如把三角形板和四边形板分开，就可以先筛出三段裸边的板。

**调用**：在 Rhino 命令行输入 `rsSelectBySrfEdgeCount`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSelectBySrfEdgeCount/example.svg'
</script>

## 操作示意

一段裸边就是只属于一个面的边。图中每块板都独立，右图橙色的两块各有三段裸边。

<ClientShot command :image-src="viewportImage" file="rsSelectBySrfEdgeCount-zh.png" alt="rsSelectBySrfEdgeCount · 按曲面边数选择" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先输入裸边段数。直接回车使用 3。
2. 再选要筛选的曲面或多重曲面，按回车。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 裸边段数 | Naked segments | 数值 | 3 | 整数 ≥ 1 | 按每个对象统计。 |

**输出**：选中裸边总段数与输入值相等的对象。

**备注**：多重曲面内部共用的边不算，孔洞边缘也可能贡献裸边。一条直边若被分段，会算作多段。
