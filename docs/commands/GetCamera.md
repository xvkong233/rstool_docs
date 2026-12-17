# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="GetCamera：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/GetCamera_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> GetCamera

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：读取当前 Rhino 视口的摄像机信息。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 先在 Rhino 激活要读取的视口，再将 Active 设为 True。CameraLocation 和 CameraTarget 可接到 SetCamera，用于复用当前镜头位置和目标。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Active | Active | 布尔 | False |  | 是否获取当前摄像机信息 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| CameraLocation | CameraLocation | 点 | 摄像机位置点 |
| CameraTarget | CameraTarget | 点 | 摄像机目标点 |
| CameraPlane | CameraPlane | 平面 | 摄像机平面 |
