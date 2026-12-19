# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDivideCrvByRoundedCount：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b35d546d-dd66-5374-afaa-162392f61154.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b35d546d-dd66-5374-afaa-162392f61154.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDivideCrvByRoundedCount · 按圆整数量分割曲线

> [rsMenu](./rsMenu) → **曲线** → 按圆整数量分割曲线

[← 返回命令目录](/commands/)

**功能**：沿曲线放等分点，尽量接近指定间距，又不在最后剩下一截短段。比如给栏杆排立柱，先定大概柱距，再让程序把整段均分。

**调用**：在 Rhino 命令行输入 `rsDivideCrvByRoundedCount`（命令行交互）

<script setup>
import viewportImage from '../assets/rsDivideCrvByRoundedCount/example.svg'
</script>

## 操作示意

例如沿一条 10 米长的开放曲线排点，参考间距设 1.5 米。下图演示为什么最后得到 7 段、8 个点。

<ClientShot command :image-src="viewportImage" file="rsDivideCrvByRoundedCount-zh.png" alt="rsDivideCrvByRoundedCount · 按圆整数量分割曲线" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在选线时设置「参考间距」，按模型单位输入。毫米模型里 1.5 米填 1500。
2. 选好是否群组，再选择一条或多条曲线，按 Enter。
3. 量一下相邻点沿曲线的间距。多条曲线各自取整，实际间距会略有差别。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 参考间距 | RefDistance | 数值 | 首次 1.5 米 | 正数 | 曲线长度除以参考间距后取最近的整数。结果为 0 时减小间距。 |
| 群组 | Group | 选项 | 是 | 是或否 | 每条曲线的点单独成组。 |

**输出**：只新增点对象，输入曲线仍然完整。

**备注**：有最大间距要求时，记得复核实际值。取整后间距可能略大于参考值。
