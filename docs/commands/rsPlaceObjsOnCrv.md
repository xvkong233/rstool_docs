# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPlaceObjsOnCrv：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4b0dcc96-9f97-5760-8a18-d936b47e6106.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4b0dcc96-9f97-5760-8a18-d936b47e6106.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPlaceObjsOnCrv · 沿曲线摆放对象

> [rsMenu](./rsMenu) → **变动** → 沿曲线摆放对象

[← 返回命令目录](/commands/)

**功能**：沿弯路按指定点排灯杆或座椅。点对象控制数量和位置，曲线决定朝向。

**调用**：在 Rhino 命令行输入 `rsPlaceObjsOnCrv`（打开设置窗口）

## 界面怎么用

先在 Rhino 建好目标点。需要沿坡面调整时，再选参照面。

<ClientShot command file="rsPlaceObjsOnCrv-zh.png" alt="rsPlaceObjsOnCrv · 沿曲线摆放对象" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选源物体和目标曲线，再选已有的目标点对象。
2. 确认底部中心或手动指定定位点，可选参照面。
3. 核对旋转和预览，点生成。

## 效果示例

![示意图。按已有点位沿弯道布置，橙色表示各物体的朝向。](../assets/rsPlaceObjsOnCrv/example.svg)
*示意图。按已有点位沿弯道布置，橙色表示各物体的朝向。*

**输出**：将所选物体依据参照点与目标曲线（及可选参照面）的几何关系，放置/对齐到曲线上

**备注**：预览不对时先检查定位点，再看目标曲线走向和参照面法线。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=114750738471373&bvid=BV1NYKZzBEi1&cid=30714561625&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool一键按曲线放置模型"></iframe>
*RsTool一键按曲线放置模型*
