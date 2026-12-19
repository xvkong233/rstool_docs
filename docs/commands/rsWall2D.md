# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWall2D：与 rsWall 共用菜单图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWall2D · 二维墙体快捷入口

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

::: info 2.0 说明

此快捷入口仍保留，以二维模式打开统一墙体面板，也可在面板中切换三维。

[查看 2.0 命令变化与对照](/commands/v2)

:::

> 在 Rhino 输入 `rsWall2D`。此入口与 [rsWall](./rsWall) 共用图标。

**功能**：直接从二维开始画墙。已有平面线稿可以沿线生成墙体，也可以按指定墙厚重新画。

**调用**：在 Rhino 命令行输入 `rsWall2D`（打开设置窗口）

## 界面怎么用

这是 [rsWall](./rsWall) 的二维入口。先定基线靠哪一侧，再填墙厚，避免画完发现墙身偏到另一边。

<ClientShot command file="rsWall2D-zh.png" alt="rsWall2D · 二维墙体快捷入口" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 窗口直接进入二维绘图，需要时可以切换三维。
2. 设墙厚和绘制基线。二维可选填充图案，三维设置墙高和底标高。
3. 用直线或三点圆弧连续绘制。选控制点曲线时，布置控制点后按 Enter。已有平面线稿可用拾取曲线，处理多条时用批量转墙。
4. 点“重新起点”从别处接着画。完成后点“结束并关闭”。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | 选项 | 二维 | 二维 / 三维 | 此入口从二维开始，切换只影响后续绘制。 |
| 绘制方式 | Drawing method | 选项 | 直线 | 直线 / 圆弧 / 控制点曲线 / 拾取曲线 | 控制点决定曲线走势，已有基线要水平。 |
| 墙体厚度 | Width | double | 200 mm | > 模型容差 | 可直接输入，或点常用墙厚按钮。 |
| 绘制基线与偏移 | Baseline | group | 中心 / 0 | 中心 / 左边 / 右边；偏移可正可负 | 左右按绘制方向判断，正偏移向左。改厚度时保持所选基线。 |
| 二维填充 | Fill | group | 无填充 | 无填充 / Solid / 文档填充图案 | 二维模式可调填充缩放与旋转。 |
| 三维高度与底标高 | Height and base elevation | 长度 | 3000 mm / 当前工作平面 | 高度大于模型容差 | 手动输入底标高时使用绝对标高。 |

**输出**：参数二维墙；切换三维后绘制三维墙。

**备注**：切换二维和三维时，已画好的墙会保留，未画完的那一段会取消。已有墙要改维度，在属性面板的“墙体表示”里点“转换所选墙体”。

## 面板下方的操作

- **编辑已有** 可以把当前墙厚和填充应用到已有二维墙。只改厚度也可以用 [rsWall2DProperties](./rsWall2DProperties)。
- **布尔开洞** 用闭合实体切三维墙。**成功参与开洞的切割物会被删除**，还要用就先复制一份。
- **取消开洞** 恢复自由洞口处的墙体，保留门窗和电梯洞口。已删除的切割物不会恢复。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117020293078799&bvid=BV1y2GG6kEBm&cid=40504723234&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="rsWall2D 二维墙体教学视频"></iframe>
*rsWall2D 二维墙体教学视频*
