# <span class="rstool-command-icon rstool-command-icon--heading" title="rsWalker：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/2bb1c859-1f2c-5518-9ef9-b216ae5a5656.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/2bb1c859-1f2c-5518-9ef9-b216ae5a5656.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsWalker · 行走模拟

> [rsMenu](./rsMenu) → **趣味** → 行走模拟

[← 返回命令目录](/commands/)

**功能**：用键盘在模型里走一遍，检查街道尺度或室内动线。漫游只移动相机。

**调用**：在 Rhino 命令行输入 `rsWalker`（命令行交互）

<script setup>
import viewportImage from '../assets/rsWalker/image1.png'
</script>

## 视口示例

下图是漫游时的视口控制条。先试低速，再根据场景调速。

<ClientShot command :image-src="viewportImage" file="rsWalker-zh.png" alt="rsWalker · 行走模拟" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 命令行输入 rsWalker
2. 首次：设置速度/帧率/移动触发/输入锁定并启动
3. 之后：可停止/调参/查看状态
4. 在视口中按住触发键 + WASD/QE 漫游移动相机

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 速度 | Speed | double | 3.0 | 0.1~1000 | 移动速度 m/s |
| 帧率 | FPS | integer | 120 | 15~240 | 目标刷新帧率 |
| 移动触发 | MoveTrigger | toggle | Shift | Shift/RightMouse | 按住此键配合 WASD/QE 移动 |
| 输入锁定 | InputLock | toggle | false | 关闭/开启 | 锁定输入以捕获命令相关按键 |

**输出**：进入 FPS 式漫游模式，在视口中用 WASD/QE 移动相机（不修改几何）

**备注**：在活动视口按 Esc 退出。切换活动视口会停止本次漫游并释放按键控制。
