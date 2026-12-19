# <span class="rstool-command-icon rstool-command-icon--heading" title="rsShadow：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b75cb2ad-bac8-5839-8dad-0506e91b6621.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b75cb2ad-bac8-5839-8dad-0506e91b6621.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsShadow · 阴影分析

> [rsMenu](./rsMenu) → **分析** → 阴影分析

[← 返回命令目录](/commands/)

**功能**：想知道楼影一天里会扫过哪些地方，可以把不同时刻的阴影叠在世界 XY 平面上。

**调用**：在 Rhino 命令行输入 `rsShadow`（命令行交互）

<script setup>
import viewportImage from '../assets/rsShadow/example.svg'
</script>

## 操作示意

原理示意。先在 Rhino 开启太阳并核对项目位置与日期，生成后再看文末的实际叠影示例。

<ClientShot command :image-src="viewportImage" file="rsShadow-zh.png" alt="rsShadow · 阴影分析" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在 Rhino 的太阳设置中启用 Sun，核对日期、地点与北向。
2. 启动命令后选择建筑物，可用 Brep、网格或 SubD。
3. 输入起止小时。工具每隔 10 分钟取样一次，结束小时不能早于开始小时。

## 效果示例

![rsShadow · 逐时刻阴影投影曲线堆叠效果](../assets/rsShadow/image1.png)
*阴影分析：按 10 分钟间隔生成的逐时刻阴影投影曲线堆叠*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 起始小时 | startHour | integer | 8 | 0 – 23 | 阴影分析开始时刻（本地时间） |
| 结束小时 | endHour | integer | 17 | 0 – 23，且 ≥ 起始小时 | 阴影分析结束时刻 |

**输出**：各时刻的阴影投影曲线，以及半透明阴影填充面

**备注**：要按区域累计日照时数，可用 [rsSunlightAnalysisByGrid](./rsSunlightAnalysisByGrid)。
