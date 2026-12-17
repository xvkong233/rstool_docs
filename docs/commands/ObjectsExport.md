# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ObjectsExport：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FileExport_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ObjectsExport

> 模块：GH组件 / Util

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：将指定的曲线、多重曲面和网格保存到单独的 Rhino 3DM 文件，输出路径、数量和写入状态。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Util 分组拖入此组件。
2. 把要保存的曲线、多重曲面和网格接到 Objects，FilePath 填写 .3dm 文件路径。先保持 On=False 查看 Status。
3. 需要跳过无效对象、保存其余对象时打开 AllowPartial。确认后把 On 从 False 切到 True，检查 Written、Skipped 和 Status。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| On | On | 布尔 | False |  | 从 False 切到 True 导出一次，重开与重算仅预览 |
| Objects | Objects | 几何列表 |  |  | 待导出物体 |
| FilePath | FilePath | 文本 |  |  | 目标 3DM 文件完整路径，不覆盖旧文件 |
| AllowPartial | Partial | 布尔 | False |  | 明确允许跳过无效或不支持的对象 |

已有同名文件时，改用新的路径。

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| Path | Path | 文本 | 目标或实际输出路径 |
| Written | Written | 整数 | 本次实际写入数 |
| Skipped | Skipped | 整数 | 无效或不支持的对象数量 |
| Status | Status | 文本 | 预览、完成或跳过原因 |
