# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAxisLock：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c42bee2f-ff92-5aed-8601-f3e9b800cfd2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c42bee2f-ff92-5aed-8601-f3e9b800cfd2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAxisLock · 轴向锁定

> [rsMenu](./rsMenu) → **辅助** → 轴向锁定

[← 返回命令目录](/commands/)

**功能**：画线或移动物体时，选好基点就能用方向键沿世界 X、Y 或 Z 轴取下一点。

**调用**：在 Rhino 命令行输入 `rsAxisLock`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAxisLock/example.svg'
</script>

## 操作示意

右键箭头锁 X，左键箭头锁 Y，上箭头锁 Z，下箭头解除。

<ClientShot command :image-src="viewportImage" file="rsAxisLock-zh.png" alt="rsAxisLock · 轴向锁定" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行命令，按命令行提示确认轴锁定已开启；再次运行即可关闭。
2. 在有基点的取点阶段，按右方向键锁 X、左方向键锁 Y、上方向键锁 Z。
3. 按下方向键解除当前轴约束，再继续取点。

**输出**：开启或关闭方向键轴锁定，在带基点的取点过程中沿世界 X、Y、Z 轴约束方向。

**备注**：轴向固定使用世界坐标，不随当前工作平面旋转。首次无保存设置时默认关闭，之后会记住开关状态。不是所有鼠标操作都适用：没有可用的带基点取点过程时不会接管方向键。若未生效，可运行 [rsAxisLockStatus](./rsAxisLockStatus) 查看状态。无需设置窗口。
