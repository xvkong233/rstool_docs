# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWipeout：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/b1194c76-750b-50f9-a1d1-02b9ea05adb2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/b1194c76-750b-50f9-a1d1-02b9ea05adb2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWipeout · 区域覆盖

> [rsMenu](./rsMenu) → **出图** → 区域覆盖

[← 返回命令目录](/commands/)

**功能**：在编号或索引文字下面盖一块遮罩，让密集的底图线条在文字周围断开，原线仍能编辑。

**调用**：在 Rhino 命令行输入 `rsWipeout`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWipeout/example.svg'
</script>

## 操作示意

把遮罩移到文字下方、底图上方，再检查边框是否需要打印。

<ClientShot command :image-src="viewportImage" file="rsWipeout-zh.png" alt="rsWipeout · 区域覆盖" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择封闭平面曲线，或选 Polygon 逐点绘制多边形。至少拾取三个点后可用 Close 闭合。
2. 检查遮罩和标注的前后顺序。需要调整时再次运行命令，用 Front 或 Back 改变层次。
3. 出图前检查边框模式。只想在编辑时看见边界，保留 ScreenOnly 即可。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 更换边界 | Edit | 选项 |  |  | 选一个已有遮罩，再指定新的边界。 |
| 边框 | Frame | 选项 | ScreenOnly |  | Hidden 隐藏边框，Visible 显示并打印，ScreenOnly 只在屏幕显示。 |
| 升级 | Upgrade | 选项 |  |  | 将旧版填充遮罩转为专用对象，普通填充不参与。 |

**输出**：在二维图纸上遮住符号或文字背后的线稿，保留底图和原始边界。

**备注**：遮罩适合二维线稿。在渐变背景、图片或三维渲染中，背景色填充可能明显可见。
