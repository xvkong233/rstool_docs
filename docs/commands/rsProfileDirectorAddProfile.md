# <span class="rstool-command-icon rstool-command-icon--heading" title="rsProfileDirectorAddProfile：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/1d4f3e3c-0e6d-5151-ad9a-dad4070cbc1f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/1d4f3e3c-0e6d-5151-ad9a-dad4070cbc1f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsProfileDirectorAddProfile · Profile Director添加截面

> [rsMenu](./rsMenu) → **辅助** → Profile Director添加截面

[← 返回命令目录](/commands/)

**功能**：把自己画的线脚轮廓存到截面库，下次沿其他路径生成时可以直接复用。

**调用**：在 Rhino 命令行输入 `rsProfileDirectorAddProfile`（命令行交互）

<script setup>
import viewportImage from '../assets/rsProfileDirectorAddProfile/example.svg'
</script>

## 操作示意

定位点决定截面怎样贴在路径上。示意图用截面左下角对齐。

<ClientShot command :image-src="viewportImage" file="rsProfileDirectorAddProfile-zh.png" alt="rsProfileDirectorAddProfile · Profile Director添加截面" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 输入 rsProfileDirectorAddProfile，选择封闭平面轮廓曲线。
2. 指定截面参考点并输入名称。
3. 保存到当前 ProfileDirector 截面库，完成后打开客户端对应的截面库。

**输出**：将所选封闭平面曲线作为截面保存到 ProfileDirector 用户截面库

**备注**：仅接受封闭且平面的曲线，参考点用于后续路径定位。2.0 将保存后的截面库浏览并入客户端；该添加截面命令仍单独保留。
