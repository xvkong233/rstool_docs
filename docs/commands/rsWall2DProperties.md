# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWall2DProperties：右键点击 rsWall 按钮" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5bdc5dd8-c655-5558-81ce-4212e1c6f673.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWall2DProperties · 平面墙属性

> [rsMenu](./rsMenu) → **建筑** → 平面墙属性

[← 返回命令目录](/commands/)

> 右键点击工具栏中的 [rsWall](./rsWall) 按钮可运行本命令；这里显示的是它们共用的按钮图标。

**功能**：平面改方案时，一次选中多道二维墙，统一修改墙厚。

**调用**：在 Rhino 命令行输入 `rsWall2DProperties`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWall2DProperties/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「选中二维隔墙」和「输入新厚度」的说明。

<ClientShot command :image-src="viewportImage" file="rsWall2DProperties-zh.png" alt="rsWall2DProperties · 平面墙属性" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择需要改厚度的一组二维墙，按 Enter 确认。
2. 在 Rhino 命令行输入新墙厚，按当前文档单位填写。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 墙厚 | Thickness | 长度 |  | 当前模型单位 | 输入新的墙厚，所选二维墙会一起更新。 |

**输出**：以新厚度重建所选墙体及其相关交接。

**备注**：此入口适合统一多道墙的厚度。需要编辑某墙的表示或其他属性时，选中墙并打开 Rhino 属性面板。新建墙请用 [rsWall](/commands/rsWall)。

例如把隔墙统一改成 120 mm，毫米文件输入 120，米文件输入 0.12。还要一起改填充，可到 [rsWall](./rsWall) 的二维模式选“编辑已有”。
