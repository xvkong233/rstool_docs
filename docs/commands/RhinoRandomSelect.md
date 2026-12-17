# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="RhinoRandomSelect：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/RhinoRandomUnselect_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> RhinoRandomSelect

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：用指定的随机种子，从 Rhino 当前已选对象中随机保留或取消选择一定比例。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 先在 Rhino 里选好候选对象。设置 Percent 与 Seed，再决定这个比例用来取消选择，还是开启 Keep 用来保留选择。
3. 查看 Kept 和 Removed，再把 On 从 False 切换到 True，应用到当前选择。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| On | On | 布尔 | False |  | 由关闭切至开启执行一次，预先选择 Rhino 对象。 |
| Percent | Percent | 数值 | 50 | 0–100% | 取消选择比例（%），范围 0–100。开启 Keep 后为保留比例。 |
| Seed | Seed | 整数 | 1 |  | 相同选集和种子产生相同结果 |
| Keep | Keep | 布尔 | False |  | 比例表示保留而非取消选择 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Kept | Kept | 整数 | 保留选中数量 |
| Removed | Removed | 整数 | 取消选择数量 |
