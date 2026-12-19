# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveAlongNormal：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7764be2b-9223-523a-a496-7814e0139810.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7764be2b-9223-523a-a496-7814e0139810.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveAlongNormal · Subd沿法线移动

> [rsMenu](./rsMenu) → **SubD 辅助** → Subd沿法线移动

[← 返回命令目录](/commands/)

**功能**：把曲面上的几个控制点一起向外推或向里收。每个点沿自己的法线移动，适合给弯曲的外壳局部加厚或压出凹槽。

**调用**：在 Rhino 命令行输入 `rsMoveAlongNormal`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMoveAlongNormal/example.svg'
</script>

## 操作示意

这张剖面示意图里，绿色箭头表示方向，橙色点是选中的控制点。

<ClientShot command :image-src="viewportImage" file="rsMoveAlongNormal-zh.png" alt="rsMoveAlongNormal · Subd沿法线移动" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 打开 SubD 或网格的控制点，选中需要移动的一组点。
2. 拖动鼠标看效果并点选确认，也可以直接输入移动距离后回车。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 移动距离 | Distance | 数值 | 拖动或输入 | 模型单位 | 正数顺法线，负数逆法线。 |

**输出**：直接更新原物体上的控制点。

**备注**：正负方向看模型法线。先输入一个小值，确认外凸还是内凹，再增加距离。
