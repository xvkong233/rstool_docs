# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPBRToCustomMaterial：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d766a062-a795-593c-8877-a47fadd6fd74.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d766a062-a795-593c-8877-a47fadd6fd74.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPBRToCustomMaterial · PBR转自定义材质

> [rsMenu](./rsMenu) → **材质** → PBR转自定义材质

[← 返回命令目录](/commands/)

**功能**：把所选物体用到的 PBR 材质换成 Rhino 自定义材质，适合只需要基础颜色、贴图和透明度的交付场景。

**调用**：在 Rhino 命令行输入 `rsPBRToCustomMaterial`（命令行交互）

<script setup>
import viewportImage from '../assets/rsPBRToCustomMaterial/example.svg'
</script>

## 操作示意

图中木纹表示保留下来的基础贴图。转换后的反射设为零，金属和高光效果会有明显差别。

<ClientShot command :image-src="viewportImage" file="rsPBRToCustomMaterial-zh.png" alt="rsPBRToCustomMaterial · PBR转自定义材质" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先在少量有代表性的物体上试转。选择使用 PBR 材质的物体后回车。
2. 看命令行报告的转换、跳过和失败数量，在渲染视图核对贴图和透明度。

**输出**：建立自定义材质并分配给匹配的对象，跳过非 PBR 材质。

**备注**：转换只保留基础外观信息。后续还要调金属度、粗糙度等 PBR 参数时，先留一份原文件。
