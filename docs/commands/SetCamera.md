# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="SetCamera：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/Camera_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> SetCamera

> 模块：GH组件 / Animation

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：从 Grasshopper 设置 Rhino 视口的相机，并可输出给定网格在该相机下的轮廓线。

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Animation 分组拖入此组件。
2. 连接相机位置 Location 和目标 Target，按需要设置镜头 Len、旋转 Bias、向上向量 Up 与投影模式 IsParallel。
3. 默认固定到首次启用时的视口。要在切换视口时继续控制当前视口，开启 Follow；关闭 On 解除绑定。
4. 需要从当前镜头提取轮廓线时，把网格接到 Mesh。

## 输入端口

| 端口 | 简写 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| On | On | 布尔 | False |  | 是否控制摄像机 |
| Location | Location | 点 |  |  | 摄像机位置 |
| Target | Target | 点 |  |  | 摄像机目标点 |
| Len | Len | 数值 | 30 |  | 镜头焦距 |
| Bias | Bias | 数值 | 0 |  | 摄像机旋转角度 |
| Up | Up | 向量 | Z 轴 |  | 相机向上方向 |
| Mesh | Mesh | 网格列表 | 可留空 |  | 用于求网格轮廓线的网格物体 |
| IsParallel | IsParallel | 布尔 | False |  | 是否使用平行投影 |
| Follow | Follow | 布尔 | False |  | 开启时跟随当前视口，关闭时固定到首次启用的视口。关闭 On 解除绑定。 |

## 输出端口

| 名称 | 简写 | 类型 | 说明 |
| --- | --- | --- | --- |
| cameraPlane | cameraPlane | 平面 | 相机平面 |
| meshOutLines | meshOutLines | 曲线列表 | 网格轮廓线 |
