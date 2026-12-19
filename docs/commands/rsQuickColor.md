# <span class="rstool-command-icon rstool-command-icon--heading" title="rsQuickColor：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e7a2a448-616d-5139-a1e8-90bd4a7b515d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e7a2a448-616d-5139-a1e8-90bd4a7b515d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsQuickColor · 快速着色

> [rsMenu](./rsMenu) → **材质** → 快速着色

[← 返回命令目录](/commands/)

**功能**：给体块快速试配色。只想换一栋楼就把颜色应用到物体，要统一整层的配色就应用到图层。

**调用**：在 Rhino 命令行输入 `rsQuickColor`（打开设置窗口）

## 界面怎么用

窗口上方选配色模板，中间点色块，底部决定改哪些对象和属性。点色块会直接应用，建议先核对底部勾选项。

<ClientShot command file="rsQuickColor-zh.png" alt="rsQuickColor · 快速着色" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先选要改色的物体并打开面板。也可以先点色块，再按提示选物体。
2. 选「应用到物体」或「应用到图层」，需要时可同时勾选。
3. 只改显示色时，取消「同时应用颜色和材质」并左键点色块。只改材质就右键点。需要两者一致就保留勾选。

## 效果示例

![在体块模型上比较配色。调整图层时，注意同层还有哪些物体也会跟着变。](../assets/rsQuickColor/image1.png)
*在体块模型上比较配色。调整图层时，注意同层还有哪些物体也会跟着变。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 透明度 | Transparency | 数值 | 0 | 0–100 | 0 不透明，100 全透明。需要透明效果时记得应用材质。 |

**输出**：更新目标物体或图层的显示颜色、材质，或同时更新两者。

**备注**：普通视图和渲染视图看起来不一致时，先查颜色和材质各自的来源。物体直接指定的颜色或材质会优先于图层设置。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116754642639698&bvid=BV1U6jN6MELo&cid=39143082515&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 快速着色（Quick Color）演示教学（B 站）"></iframe>
*RsTool · 快速着色（Quick Color）演示教学（B 站）*
