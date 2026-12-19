# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBatchViewCapture：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/674b0502-6065-5b17-bc7b-a2e050dc5770.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBatchViewCapture · 批量视图捕捉

> [rsMenu](./rsMenu) → **视角** → 批量视图捕捉

[← 返回命令目录](/commands/)

**功能**：把文档里保存的每个命名视图各出一张 PNG，适合一次交付同一方案的多个机位。

**调用**：在 Rhino 命令行输入 `rsBatchViewCapture`（命令行交互）

<script setup>
import viewportImage from '../assets/rsBatchViewCapture/example.svg'
</script>

## 操作示意

切换的是机位。要逐张恢复快照记录的场景状态，请用 [rsBatchSnapshotCapture](./rsBatchSnapshotCapture)。

<ClientShot command :image-src="viewportImage" file="rsBatchViewCapture-zh.png" alt="rsBatchViewCapture · 批量视图捕捉" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先保存好要导出的命名视图，再选择输出文件夹。
2. 检查图片总数、重名自动编号数量和恢复范围，再开始逐张导出 PNG。
3. 停止后已生成的图片会保留，核对完成数量。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 导出文件夹 | ExportFolder | folder | 无 | 任意本地路径 | 对话框选项：文件夹选择器指定全部命名视图 PNG 的输出目录 |

**输出**：批量导出所有命名视图为 PNG 图片到指定文件夹

**备注**：结束后会尝试恢复原视图。若提示未完整恢复，请检查当前视角。
