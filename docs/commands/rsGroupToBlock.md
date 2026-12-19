# <span class="rstool-command-icon rstool-command-icon--heading" title="rsGroupToBlock：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4cd43346-0c7e-5fc2-8947-8fc359ab6542.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4cd43346-0c7e-5fc2-8947-8fc359ab6542.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsGroupToBlock · 组转块

> [rsMenu](./rsMenu) → **图块** → 组转块

[← 返回命令目录](/commands/)

**功能**：把当前模型里的所有组转换成图块，嵌套组由内向外处理。整张图都会参与，建议先另存副本。

**调用**：在 Rhino 命令行输入 `rsGroupToBlock`（命令行交互）

<script setup>
import viewportImage from '../assets/rsGroupToBlock/example.svg'
</script>

## 操作示意

左图虚线表示组，右图绿色框表示转成图块后的层级。

<ClientShot command :image-src="viewportImage" file="rsGroupToBlock-zh.png" alt="rsGroupToBlock · 组转块" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 回到模型空间，检查组里有无隐藏、锁定或外部引用成员。
2. 运行命令，查看命令行的转换结果或未能处理的原因。
3. 检查嵌套关系和原位置，再保存文件。

**输出**：将组成员组织成图块实例，保留嵌套层级。

**备注**：如有不能安全转换的成员，请先处理提示中的对象。
