# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTxtReader：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e35441c8-405d-5aea-bb1c-c15cdad82083.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e35441c8-405d-5aea-bb1c-c15cdad82083.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTxtReader · 文本阅读器

> [rsMenu](./rsMenu) → **趣味** → 文本阅读器

[← 返回命令目录](/commands/)

**功能**：在 Rhino 命令历史里分页看文本，查阅项目说明时可以直接跳到某一行。

**调用**：在 Rhino 命令行输入 `rsTxtReader`（命令行交互）

<script setup>
import viewportImage from '../assets/rsTxtReader/example.svg'
</script>

## 操作示意

下图用正序展示翻页。默认倒序显示，想从上往下读时切到正序。

<ClientShot command :image-src="viewportImage" file="rsTxtReader-zh.png" alt="rsTxtReader · 文本阅读器" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 命令行输入 rsTxtReader，弹出文件选择对话框，选择要阅读的文本文件（默认筛选 *.txt，也可选所有文件）。
2. 自动检测编码后按行读入全部内容（兼容各种换行符；去除 BOM；空行保留）；文件较大时给出提示但仍全量载入。
3. 进入分页阅读循环，命令行按页输出，默认每页 25 行、长行按每行字数拆段显示。
4. 用命令行选项操作：下一页 / 上一页 / 跳转行号 / 每行字数 / 显示顺序（倒序/正序）/ 退出。
5. 回车或选「退出」结束阅读；Esc 取消。

## 效果示例

![Rhino 8 商业版中【明朝那些事儿】电子书阅读界面：顶部 Rhino 8 商业版菜单栏 + RSTool 已加载；左侧大段中文文本分页显示，底部命令栏提示「第 1/2705 页，选择翻页、回车或『退出』结束阅读（下一页(A) 上 一页(B) 跳行号(Shift=1) 每行字数(D=80) 显示顺序(E=正序) 退出(E)」；视口为 Rhino 默认空白工作视图](../assets/rsTxtReader/image1.png)
*在 Rhino 命令行窗口分页阅读 .txt 文本（《明朝那些事儿》第 1/2705 页）*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 下一页 | Next | 命令行选项 | — | — | 向后翻一页；已是最后一页时提示。 |
| 上一页 | Prev | 命令行选项 | — | — | 向前翻一页；已是第一页时提示。 |
| 跳转行号 | JumpLine | 命令行选项(整数) | — | 1 – 文件总行数 | 跳转到指定原文行号，定位到该行所在页首。 |
| 每行字数 | CharsPerLine | 命令行选项(整数) | 80 | 20 – 500 | 调整每行显示字数；长行超出自动拆成多段。 |
| 显示顺序 | Order | 命令行选项(开关) | 倒序 | 倒序 / 正序 | 默认倒序（窗口停末尾时底部即页首）；可切正序（适合整页可见）。 |
| 退出 | Exit | 命令行选项 | — | — | 结束阅读；直接回车等效退出。 |

**输出**：在 Rhino 命令行窗口分页显示文本文件内容；不在模型中生成任何几何。

**备注**：① 编码自动识别：UTF-8 / UTF-16LE / UTF-16BE（BOM 优先）；无 BOM 先严格 UTF-8 校验，失败回退 GBK(936)，中文 ANSI 文本一般能正常显示。 ② 默认每行 80 字、每页 25 行；「每行字数」可在 20–500 之间调整，超出自动夹取。 ③ 默认倒序：把页眉放到窗口末行，命令行停在末尾时底部即页首，从下往上读即为正文；命令行窗口能整页显示时可切「正序」从上往下读。 ④ 适合在 Rhino 内快速查阅长文本（日志、说明、数据文件），无需离开 Rhino 打开记事本。
