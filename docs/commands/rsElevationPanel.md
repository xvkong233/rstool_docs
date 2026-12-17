# <span class="rstool-command-icon rstool-command-icon--heading" title="rsElevationPanel：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/1f62fe36-5c5e-51eb-bb22-1ef48e8a09cc.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/1f62fe36-5c5e-51eb-bb22-1ef48e8a09cc.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsElevationPanel · 标高面板

> 模块：建筑 / 标高与面积

[← 返回命令目录](/commands/)

**功能**：可在 Rhino 管理楼层数据、切高、平面样式和成果。关联二维图与实时楼层视图可以同时使用。

![旧版标高窗口中的楼层列表与楼层显示范围](../assets/rsElevationPanel/image1.png)
*旧版界面示意。2.0 的「标高」为停靠面板，使用「楼层平面」生成关联二维图或打开实时视图。*

**调用**：在 Rhino 命令行输入 `rsElevationPanel`（打开设置窗口）

**交互流程**：

1. 输入 rsElevationPanel 打开“标高”停靠面板。在标高列表添加、拾取或选中已有楼层。
2. 选择一个或多个楼层。在“楼层平面”设置相对切高或绝对切割标高、上下范围和填充样式。
3. 需要独立编辑和补画的平面时，选“生成新二维图”并指定插入点。想在原位置查看与选取构件时，选“打开平面”。
4. 三维模型变化后，用“更新平面”刷新已有的关联成果。实时楼层视图也会随模型变化更新。

**备注**：

## 生成二维图，还是打开实时视图？

- **生成新二维图** 写入可独立编辑的二维墙、门窗等对象，可另外补画。多层图按插入点横向排开。更新时会保留独立补画，如果关联图元已被手工修改，则先处理面板提示的冲突。
- **打开平面** 在原位显示本层的实时平面。普通模型视口会打开浮动俯视图，在活动布局细部视口内可把一层绑定到该视口。点选和捕捉对应原有三维构件。

楼层切高与标高管理中的上下裁剪用途不同。跨多层的三维墙可以出现在多个切面，门窗按实际洞口高度表达。视频展示旧版面板时，2.0 的出图入口以本文为准。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&bvid=BV1pjha66EsJ&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · rsElevationPanel 标高面板功能介绍（B 站）"></iframe>
*RsTool · rsElevationPanel 标高面板功能介绍（B 站）*
