# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="LockGroupByName：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LockGroupByName_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> LockGroupByName

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：根据名称锁定或解锁 Grasshopper 分组中的对象。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 输入 GroupName。如果当前定义中有多个同名分组，用 GroupIndex 指定第几个匹配项，从 1 开始。
3. Unlock=False 时锁定分组成员，Unlock=True 时解锁；将 Active 设为 True 应用更改。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Active | Active | 布尔 |  |  | 是否锁定gh中指定名称的Group |
| GroupName | GroupName | 文本 |  |  | GHGroup名称 |
| Unlock | Unlock | 布尔 |  |  | 为 true 时解锁组内对象，为 false 时锁定 |
| GroupIndex | Index | 整数 | 0 |  | 同名组按画布顺序从 1 编号，0 仅接受唯一匹配 |

该组件没有输出端口。
