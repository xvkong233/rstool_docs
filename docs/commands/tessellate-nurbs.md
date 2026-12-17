# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Tessellate NURBS：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TessellateNurbs_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Tessellate NURBS

> 模块：GH组件 / Surface

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在 NURBS 单曲面或多重曲面上生成参数化铺装面板。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Surface 分组拖入此组件。
2. 先用 Pattern=0 和少量 U Count、V Count 预览分格。图案朝向需要调换时试用 Swap UV，随后从 Panels 的对应分支取出面板。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Brep | B | Brep |  |  | 要细分的 NURBS 曲面或多重曲面 |
| Pattern | P | 整数 | 0 | 0–11 | 细分图案见下方说明 |
| U Count | U | 整数 | 10 | > 0 | U 方向分段数 |
| V Count | V | 整数 | 10 | > 0 | V 方向分段数 |
| Swap UV | Swap | 布尔 | False |  | 交换曲面的 U 和 V 方向 |
| Seed | S | 整数 | 1 |  | 随机模式的固定种子，其他模式忽略此值。 |

Pattern 对照 0 四边形、1 菱形、2 三角形、3 随机四边形、4 随机四边形面板、5 斜四边形、6 六边形、7 砖纹、8 人字纹、9 八角方格、10 三六边形、11 开罗五边形。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Panels | P | Brep树 | 细分后的 Brep，每组存放在单独的数据树分支中。 |
| Group Names | N | 文本列表 | 面板树各分支的对应名称 |
