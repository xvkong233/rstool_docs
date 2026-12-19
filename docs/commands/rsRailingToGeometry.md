# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRailingToGeometry：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4ff940d5-01c9-594e-b034-46b6ef7f2b6f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4ff940d5-01c9-594e-b034-46b6ef7f2b6f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRailingToGeometry · 栏杆转普通物体

> [rsMenu](./rsMenu) → **建筑** → 栏杆转普通物体

[← 返回命令目录](/commands/)

**功能**：把参数栏杆拆成普通封闭 Brep，方便单独切割立柱、改玻璃或交给其他软件。转换会删除原参数栏杆，后续还要调参数时先复制一份。

**调用**：在 Rhino 命令行输入 `rsRailingToGeometry`（命令行交互）

<script setup>
import viewportImage from '../assets/rsRailingToGeometry/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「保留参数副本」和「普通构件」的说明。

<ClientShot command :image-src="viewportImage" file="rsRailingToGeometry-zh.png" alt="rsRailingToGeometry · 栏杆转普通物体" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择一个或多个 rsRailing 参数栏杆，运行 rsRailingToGeometry。
2. 按当前已应用造型输出全部普通封闭 Brep 构件，并删除源参数栏杆。
3. 转换后可使用 Rhino 的普通实体编辑；一次 Undo 恢复参数栏杆。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 输入对象 | Source | object | 已有参数对象 | rsRailing | 读取已经应用并保存的造型，不会把未应用的预览当作输出。 |
| 源对象处理 | Source handling | action | 删除源参数对象 | 一次 Undo / Redo | 输出完整普通构件，并删除参数源；转换后不再通过原参数页修改。 |

**输出**：完整普通封闭 Brep 构件，保留位置、图层、分组、业务用户属性、构件颜色与透明度。

**备注**：属性页“转为普通物体”和此命令作用相同，本命令支持多选。转换后不再保留可编辑的栏杆配方，建议先保存一份参数模型。只需要出二维图或取边线时，使用属性页的几何读取即可，不必提前转换。关闭创建窗口中的“生成 rsRailing 参数对象”只影响新生成结果，不会转换已有栏杆。
