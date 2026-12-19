# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFilletNonPlanar：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c7a39330-49d7-59a1-94b9-b80b722d2dfa.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c7a39330-49d7-59a1-94b9-b80b722d2dfa.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFilletNonPlanar · 非共面倒角

> [rsMenu](./rsMenu) → **曲线** → 非共面倒角

[← 返回命令目录](/commands/)

**功能**：两条线在俯视图里能转个弯接起来，侧面看却一高一低？用这个命令修剪两个端头，在中间补一段与两端相切的空间曲线。

**调用**：在 Rhino 命令行输入 `rsFilletNonPlanar`（命令行交互）

<script setup>
import viewportImage from '../assets/rsFilletNonPlanar/image2.png'
</script>

## 视口示例

在命令行先给半径，再点两个端头。图中红线是新补的过渡段。**原来的两条线会被修剪，想留底先复制。**

<ClientShot command :image-src="viewportImage" file="rsFilletNonPlanar-zh.png" alt="rsFilletNonPlanar · 非共面倒角" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 输入大于模型公差的半径，按 Enter。
2. 分别点两条不同的开放曲线，尽量靠近要连接的端头。
3. 转到侧视图检查过渡是否顺畅。如果拐向不对，撤销后重选端头。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 圆角半径 | Fillet radius | 数值 | 首次 1 | 大于文档公差 | 按模型单位输入。半径太大、端头太短时可减小半径。 |

**输出**：修剪后的两条曲线和一段独立的 NURBS 过渡线。

**备注**：半径控制投影平面上的圆角，过渡线回到三维后会适应两端高差，不能按等半径圆弧下料。两侧切线平行时无法确定圆角投影面。
