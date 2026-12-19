# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPipeSchedule：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/de90d24e-20af-5f65-b095-3675bd9c1444.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/de90d24e-20af-5f65-b095-3675bd9c1444.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPipeSchedule · 管道统计清单

> [rsMenu](./rsMenu) → **建筑** → 管道统计清单

[← 返回命令目录](/commands/)

**功能**：把智能管网导出成 CSV 清单。直管和矩形风管统计净长，弯头等管件单列中心线长，还能看数量、连接方式和规格。

**调用**：在 Rhino 命令行输入 `rsPipeSchedule`（命令行交互）

<script setup>
import viewportImage from '../assets/rsPipeSchedule/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「选择智能管件」和「核对 CSV」的说明。

<ClientShot command :image-src="viewportImage" file="rsPipeSchedule-zh.png" alt="rsPipeSchedule · 管道统计清单" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，选择 rsSmartPipe 生成的管段和管件，按 Enter 确认。
2. 选择 CSV 保存位置；工具读取有效记录并汇总导出。
3. 先看参数状态和生成时单位，再核对规格、接头尺寸、连接方式、数量和长度。使用规格库的管段还可以核对材料、标准、公称规格、壁厚系列和库编号。

**输出**：读取智能管道对象的规格与长度记录，按类型、规格和生成时单位汇总成 CSV 清单。

**备注**：只统计 [rsSmartPipe](./rsSmartPipe) 中带有效记录且参与统计的构件。普通 Rhino 管道不会自动计入。

如果直接拉伸了管件或移动了中心线，清单记录可能和模型不一致。看到参数状态提示变化时，先回到智能管道更新管网，再重新导出。
