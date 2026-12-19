# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCreateDynamicComponent：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/634b8d4b-4d24-553a-a675-68a6018890d0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/634b8d4b-4d24-553a-a675-68a6018890d0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCreateDynamicComponent · 创建动态组件

> [rsMenu](./rsMenu) → **动态组件** → 创建动态组件

[← 返回命令目录](/commands/)

**功能**：把建好的门框、门扇和把手组合成一件可以调尺寸的动态门。也可以用已有动态组件装成更大的组件，方便复用。

**调用**：在 Rhino 命令行输入 `rsCreateDynamicComponent`（命令行交互）

<script setup>
import viewportImage from '../assets/rsCreateDynamicComponent/example.svg'
</script>

## 操作示意

先让每个需要独立变化的零件都能单独选中。右图虚线圈住的是创建后的整体，左下角的点是示例原点。

<ClientShot command :image-src="viewportImage" file="rsCreateDynamicComponent-zh.png" alt="rsCreateDynamicComponent · 创建动态组件" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 给零件命名，摆好相对位置，确认当前构造平面的 X、Y 方向。
2. 选中零件或已做好的动态组件，指定组件原点。直接回车使用当前构造平面坐标中的包围盒最小角。
3. 用 [rsDynamicComponent](./rsDynamicComponent) 打开编辑器，检查节点层级，给门宽等参数添加尺寸或旋转关系。
4. 验证公式，保存模板，回到组件选项改一次门宽，检查框宽和把手是否符合预期。

**输出**：创建模板和动态实例，原先选中的零件会由实例替代。

**备注**：第一次做可先看 [入门指南](./rsDynamicComponentGuide)。零件要单独复用时，先分别创建子组件，再选它们装配。

## 动态图块素材库

可下载 [动态图块素材库（百度网盘）](https://pan.baidu.com/s/5_tgykYbh9xkF08OD11ZPkw)，打开现成组件，对照节点结构和参数设置制作自己的版本。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117128455790433&bvid=BV1sQ8A6FECp&cid=41104969276&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 是的！Rhino也有动态组件了！（B 站）"></iframe>
*RsTool · 是的！Rhino也有动态组件了！（B 站）*
