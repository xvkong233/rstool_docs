# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="当前工具栏中无对应图标" aria-hidden="true"></span> rsMeshFacadeExplode · 分解网格参数表皮

> 可直接在 Rhino 命令行输入。

[← 返回命令目录](/commands/)

> 当前工具栏中没有此命令的对应图标。横线仅表示暂无图标，不是实际按钮；请通过命令行调用。

**功能**：把整片参数表皮换成普通 Mesh 或 SubD 单元。转换后原参数对象会被删除。

**调用**：在 Rhino 命令行输入 `rsMeshFacadeExplode`（命令行交互）

<script setup>
import viewportImage from '../assets/rsMeshFacadeExplode/example.svg'
</script>

## 操作示意

要同时留下参数表皮和普通几何，请到 [rsMeshFacade](./rsMeshFacade) 的属性页用 Bake。

<ClientShot command :image-src="viewportImage" file="rsMeshFacadeExplode-zh.png" alt="rsMeshFacadeExplode · 分解网格参数表皮" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一个已有 rsMeshFacade，运行本命令；未预选时按 Rhino 命令行提示选择一个表皮。
2. 输出完整 Mesh/SubD 单元，并删除源参数表皮。
3. 需要恢复参数对象时，执行一次 Undo。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 输入对象 | Source | object | 已有参数对象 | rsMeshFacade | 读取已经应用并保存的造型，不会把未应用的预览当作输出。 |
| 源对象处理 | Source handling | action | 删除源参数对象 | 一次 Undo / Redo | 输出完整普通构件，并删除参数源；转换后不再通过原参数页修改。 |

**输出**：保留原类型的普通 Mesh/SubD 完整单元；删除源表皮。

**备注**：距离驱动和颜色驱动的 rsMeshFacade 均使用此入口。分解保留完整单元，不套用 Bake 的合并网格或同序号面分组。若要保留参数源，请用 Bake。请用本命令或属性页“分解”，不要直接输入 Rhino 的 Explode。
