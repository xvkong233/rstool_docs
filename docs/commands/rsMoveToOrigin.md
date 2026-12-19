# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveToOrigin：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f24663d4-964a-52fc-b423-2c0fd7516e8d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f24663d4-964a-52fc-b423-2c0fd7516e8d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveToOrigin · 移动到原点

> [rsMenu](./rsMenu) → **变动** → 移动到原点

[← 返回命令目录](/commands/)

**功能**：用一个基点把整个模型平移到世界原点。隐藏和锁定对象也在处理范围内，预选几个对象不能缩小范围。

**调用**：在 Rhino 命令行输入 `rsMoveToOrigin`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMoveToOrigin/example.svg'
</script>

## 操作示意

涉及测绘坐标时先保存副本并记录偏移，方便和原场地对齐。

<ClientShot command :image-src="viewportImage" file="rsMoveToOrigin-zh.png" alt="rsMoveToOrigin · 移动到原点" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先确认需要整体移动模型。只想移动几件物体时，请用 Rhino 的 Move。
2. 拾取参考点，按当前模型单位检查 XYZ 偏移，以及隐藏、锁定和引用对象的提示。
3. 基点不合适就重选。确认后检查模型与外部参照的位置。

**输出**：将指定基点移到世界原点，整个模型随之平移，包括隐藏和锁定对象。

**备注**：预选几个对象并不会缩小本命令的移动范围。
