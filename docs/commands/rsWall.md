# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWall：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWall · 墙（二维／三维）

> [rsMenu](./rsMenu) → **建筑** → 墙（二维／三维）

[← 返回命令目录](/commands/)

::: info 2.0 说明

统一墙体窗口可选择二维或三维；rsWall2D 以二维模式打开同一面板。

[查看 2.0 命令变化与对照](/commands/v2)

:::

**功能**：在同一个窗口画二维墙或三维墙。沿轴线画墙时用中心基线，沿外轮廓画墙时可固定左边或右边，改墙厚时就能保持这一侧对齐。

**调用**：在 Rhino 命令行输入 `rsWall`（打开设置窗口）

## 界面怎么用

下图是三维模式。先决定沿哪条线画，再定墙厚。沿建筑外边线描墙时，先画一小段检查墙体落在哪一侧。

<ClientShot command file="rsWall-zh.png" alt="rsWall · 墙（二维／三维）" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在顶部选择二维绘图或三维建模。
2. 设墙厚和绘制基线。二维可选填充图案，三维设置墙高和底标高。
3. 用直线或三点圆弧连续绘制。选控制点曲线时，布置控制点后按 Enter。已有平面线稿可用拾取曲线，处理多条时用批量转墙。
4. 点“重新起点”从别处接着画。完成后点“结束并关闭”。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | enum | 首次二维；之后记住上次成功模式 | 二维 / 三维 | 切换只影响后续绘制；修改已有对象请使用属性面板。 |
| 绘制方式 | Drawing method | 选项 | 直线 | 直线 / 圆弧 / 控制点曲线 / 拾取曲线 | 控制点决定曲线走势，已有基线要水平。 |
| 墙体厚度 | Width | double | 200 mm | > 模型容差 | 可直接输入，或点常用墙厚按钮。 |
| 绘制基线与偏移 | Baseline | group | 中心 / 0 | 中心 / 左边 / 右边；偏移可正可负 | 左右按绘制方向判断，正偏移向左。改厚度时保持所选基线。 |
| 二维填充 | Fill | group | 无填充 | 无填充 / Solid / 文档填充图案 | 二维模式可调填充缩放与旋转。 |
| 三维高度与底标高 | Height and base elevation | 长度 | 3000 mm / 当前工作平面 | 高度大于模型容差 | 手动输入底标高时使用绝对标高。 |

**输出**：独立的参数二维墙或三维墙。

**备注**：切换二维和三维时，已画好的墙会保留，未画完的那一段会取消。已有墙要改维度，在属性面板的“墙体表示”里点“转换所选墙体”。

## 面板下方的操作

- **编辑已有** 可以把当前墙厚和填充应用到已有二维墙。只改厚度也可以用 [rsWall2DProperties](./rsWall2DProperties)。
- **布尔开洞** 用闭合实体切三维墙。**成功参与开洞的切割物会被删除**，还要用就先复制一份。
- **取消开洞** 恢复自由洞口处的墙体，保留门窗和电梯洞口。已删除的切割物不会恢复。

## 墙顶、墙底和立面轮廓

楼板、坡屋顶等已经建好时，可用 [rsWallAttach](/commands/rsWallAttach) 让三维墙的某一端贴到目标面。需要拱形、斜边等自绘轮廓，或要把幕墙嵌进异形洞口，用 [rsEditProfile](/commands/rsEditProfile)。只想统一一组二维墙的厚度时，可运行 [rsWall2DProperties](/commands/rsWall2DProperties)。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=115871892641774&bvid=BV1nw6QB5EBX&cid=35308962903&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 智能墙体（Wall）演示教学（B 站）"></iframe>
*RsTool · 智能墙体（Wall）演示教学（B 站）*
