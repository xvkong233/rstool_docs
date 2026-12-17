# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairRailing：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/83bc5c14-49cd-50a3-9016-10832cd75405.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/83bc5c14-49cd-50a3-9016-10832cd75405.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairRailing · 添加楼梯关联扶手

> 模块：建筑 / 楼梯与坡道

[← 返回命令目录](/commands/)

**功能**：在三维参数楼梯上生成可独立编辑、随楼梯变形的扶手。

**调用**：在 Rhino 命令行输入 `rsStairRailing`（打开设置窗口）

**交互流程**：

1. 选择一部三维参数楼梯。
2. 在面板选择左侧、右侧或两侧，再设置需要的栏杆样式、尺寸和构件。
3. 点“生成”确认。选中独立扶手可以在属性面板继续编辑。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 布置侧 | Side | 选项 |  | 左侧、右侧、两侧 | 只需单侧时，取消另一侧的勾选。 |
| 样式与尺寸 | Style and dimensions | 选项 |  |  | 先选栏杆样式，再按楼梯尺寸调整高度和构件。 |

**输出**：生成独立的关联扶手，同时关闭楼梯两侧的内置扶手。

**备注**：需要楼梯一侧有扶手时可只勾选该侧。普通楼梯 Brep 不具备关联数据，沿自定义路径布置可改用 [rsRailing](/commands/rsRailing)。
