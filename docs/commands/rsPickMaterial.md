# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPickMaterial：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/eb4114bd-e408-5843-a06f-8e9f8fd1212b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/eb4114bd-e408-5843-a06f-8e9f8fd1212b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPickMaterial · 拾取材质

> [rsMenu](./rsMenu) → **材质** → 拾取材质

[← 返回命令目录](/commands/)

**功能**：在视口里点一块木饰面，直接找到它用的渲染材质。模型里有很多相近的木纹时，不用逐个翻材质列表。

**调用**：在 Rhino 命令行输入 `rsPickMaterial`（命令行交互）

<script setup>
import viewportImage from '../assets/rsPickMaterial/example.svg'
</script>

## 操作示意

橙色点表示拾取位置，右边代表找到的 Oak 材质。命令只帮你定位，后续编辑在材质面板里完成。

<ClientShot command :image-src="viewportImage" file="rsPickMaterial-zh.png" alt="rsPickMaterial · 拾取材质" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 启动命令，直接点表面，不能框选。图块里有多种材质时，放大后点具体零件。
2. 核对命令行报告的材质名称。能打开对应渲染材质时，会跳转到材质编辑器。

**输出**：定位点击处的材质，保留原选集。

**备注**：默认材质或没有渲染材质的旧材质可能无法跳转。要把材质刷到别处，用 [rsPaintBucket](./rsPaintBucket)。
