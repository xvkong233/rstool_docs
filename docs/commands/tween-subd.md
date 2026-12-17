# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Tween SubD：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TweenSubD_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Tween SubD · SubD 形态过渡

> 模块：GH组件 / SubD

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：在两份拓扑相同的 SubD 之间均匀插值，生成保留边面连接和锐边标签的中间形态。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → SubD 分组拖入此组件。
2. 复制起始 SubD，仅移动副本上的控制点来制作结束形态。这样容易保留控制点顺序和边面连接。
3. 分别接到 SubD A 和 SubD B，输入 Count。例如设为 2，会生成位于 1/3 与 2/3 处的两份过渡形态。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| SubD A | A | SubD |  |  | 起始 SubD，提供输出拓扑和锐边标签。 |
| SubD B | B | SubD |  |  | 结束 SubD；控制点顺序、边和面连接及标签必须与 A 一致。 |
| Count | N | 整数 | 1 | ≥ 1 | A 与 B 之间生成的中间 SubD 数量，不包含两端。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Tween SubDs | S | SubD列表 | 从 A 到 B 排列的中间 SubD 列表。 |
