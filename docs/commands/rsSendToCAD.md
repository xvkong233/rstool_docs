# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToCAD：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/634c5ade-9652-5c0d-8177-25afa3877d87.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/634c5ade-9652-5c0d-8177-25afa3877d87.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToCAD · 发送模型到CAD

> [rsMenu](./rsMenu) → **辅助** → 发送模型到CAD

[← 返回命令目录](/commands/)

**功能**：把 Rhino 选中的对象按实际单位传到指定 CAD 图纸。多开窗口时，先确认图纸名和接收窗口。

**调用**：在 Rhino 命令行输入 `rsSendToCAD`（命令行交互）

<script setup>
import viewportImage from '../assets/rsSendToCAD/example.svg'
</script>

## 操作示意

建议先传一条已知长度的线。在 CAD 里量一遍，确认单位后再传整张图。

<ClientShot command :image-src="viewportImage" file="rsSendToCAD-zh.png" alt="rsSendToCAD · 发送模型到CAD" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先在 CAD 中激活要收图的图纸。核对 Rhino 模型单位和 CAD 图纸的 INSUNITS，再运行命令。
2. 多开 CAD 时按窗口标题、进程号选序号，按 Esc 可取消。若提示配套更新后尚未发送，保存并按提示重开 CAD，再次运行。
3. 使用预选对象或按提示选择。发送后在 Rhino 核对批次号和实际目标图纸名，等待接收期间保持该图纸活动。

**输出**：将所选对象按真实单位发送到 AutoCAD 或中望 CAD 2026，可在多个窗口中指定接收实例。

**备注**：

## 首次安装与接收

命令会检查对应的 CAD 配套。若提示文件仍被占用，先保存并完全关闭相应 CAD，运行一次命令完成更新，再打开目标图纸发送。单纯更新配套不会传图。

## 发送后 CAD 没有反应

自动接收绑定发送时接收端最近报告的实例和图纸。切换过图纸时先切回原图，检查配套是否已加载。普通 DWG 仍在排队时，可在 **CAD** 的目标图纸运行 `rsCadReceivePending`。手动接收会领取最早的适用批次，可能来自其他目标，请先检查队列。Rhino 中的[同名命令](./rsCadReceivePending)用于反方向。

## 单位与转换规则

普通模型走 DWG 2018，传输后请复核图层、文字和标注。带 [区域覆盖](./rsWipeout) 的批次要求兼容接收端在线。要保留 DWG 动态块的可见性状态，可试用 [导入 DWG 动态块](./rsImportDynamicDwg)。
