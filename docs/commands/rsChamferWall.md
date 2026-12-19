# <span class="rstool-command-icon rstool-command-icon--heading" title="rsChamferWall：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/736c0996-df5f-510a-a1d2-11c540df02ff.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/736c0996-df5f-510a-a1d2-11c540df02ff.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsChamferWall · 墙体倒斜角

> [rsMenu](./rsMenu) → **建筑** → 墙体倒斜角

[← 返回命令目录](/commands/)

**功能**：为两堵同维度直墙设置两侧退距，连接成斜角；非零退距会增加一个独立斜墙段。

**调用**：在 Rhino 命令行输入 `rsChamferWall`（命令行交互）

<script setup>
import viewportImage from '../assets/rsChamferWall/example.svg'
</script>

## 操作示意

左图展示操作前的状态，右图展示结果。点数字查看「选择顺序」和「检查切角」的说明。

<ClientShot command :image-src="viewportImage" file="rsChamferWall-zh.png" alt="rsChamferWall · 墙体倒斜角" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 依次点选两堵直墙需要保留的一侧。
2. 先输入第一堵墙的退距，再输入第二堵墙的退距。做等距切角时，第二次直接接受上一个值。
3. 确认预览和结果；两侧都为0时直接连接。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 两侧退距 | Setbacks | group | 首侧500 mm；第二侧跟随首侧 | ≥0 | 沿墙中心轴线从交点量取，按文档单位输入。 |

**输出**：保留原两堵墙，并按退距新增斜墙段。

**备注**：非零倒角要求同墙宽，三维还需同高度、同底标高。不能切入门窗或电梯占宽；曲墙、平行墙、混维、冲突交接规则或带不兼容自由洞口时会拒绝，原墙保留。
