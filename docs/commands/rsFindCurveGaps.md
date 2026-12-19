# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFindCurveGaps：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b67dfb6d-4d31-5cbd-80b7-bf7194c39d62.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b67dfb6d-4d31-5cbd-80b7-bf7194c39d62.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFindCurveGaps · 查找线头

> [rsMenu](./rsMenu) → **曲线** → 查找线头

[← 返回命令目录](/commands/)

**功能**：把有问题的线头标在视口里。鼠标移到一个端点上，就能先看它准备接到哪里，再决定延伸、修剪还是跳过。

**调用**：在 Rhino 命令行输入 `rsFindCurveGaps`（命令行交互）

<script setup>
import viewportImage from '../assets/rsFindCurveGaps/image1.png'
</script>

## 视口示例

只想查局部，先选好相关曲线再运行。**没有预选到符合条件的曲线时，会检查文档里可见、未锁定的有效非参照曲线。** 图中 250 毫米是示例容差。

<ClientShot command :image-src="viewportImage" file="rsFindCurveGaps-zh.png" alt="rsFindCurveGaps · 查找线头" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 设置 Tolerance，放大需要检查的端头。蓝色表示线头，鼠标指向时变红。
2. 对照箭头和视口提示，检查延伸或修剪的方向和距离。有多个方案时用 NextSolution 切换。
3. 单击执行当前方案。接错就用 UndoLast 退回上一次修复，继续看下一个线头，按 Enter 结束。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 容差 | Tolerance | 数值 | 首次 10 mm | 不小于模型绝对公差 | 自动换算模型单位。无单位文档初值为 10。 |
| 删除短线 | DeleteShortCurves | 选项 | 否 | 是或否 | 开启后，没有连接方案且长度小于容差的短线可以单击删除。 |
| 切换方案 | NextSolution | 选项 | 按需 | 有多个候选时 | 对照切线延长、修剪到交点或接到其他端点等方案。 |
| 撤回上次修复 | UndoLast | 选项 | 按需 | 命令运行期间 | 只回退上一步修复。 |

**输出**：每次单击都会应用当前修复。退出工具会保留已经完成的改动。

**备注**：不确定要不要删短线时，保持「删除短线」关闭。只需批量接合小缝时可用 [rsRepairOpenCurves](./rsRepairOpenCurves)。
