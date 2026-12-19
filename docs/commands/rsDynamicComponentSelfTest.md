# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsDynamicComponentSelfTest · 动态组件自检

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：动态组件表现异常时，检查组件运行环境。测试在临时文档中进行，当前模型保持不变。

**调用**：在 Rhino 命令行输入 `rsDynamicComponentSelfTest`（命令行交互）

<script setup>
import viewportImage from '../assets/rsDynamicComponentSelfTest/example.svg'
</script>

## 操作示意

检查结果显示在 Rhino 命令历史中。图中用 PASS 表示通过。

<ClientShot command :image-src="viewportImage" file="rsDynamicComponentSelfTest-zh.png" alt="rsDynamicComponentSelfTest · 动态组件自检" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在命令行运行 rsDynamicComponentSelfTest，等测试完成。
2. 先看汇总，再回看未通过的项目。

**输出**：列出各项测试结果和通过数量。

**备注**：如果只有某个组件出问题，仍需单独检查它的模板、公式和输入。
