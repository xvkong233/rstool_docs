# <span class="rstool-command-icon rstool-command-icon--heading" title="rsGradientSelcectByCrv：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e8c466b6-9044-5af3-a5ca-a53a0367ba9c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e8c466b6-9044-5af3-a5ca-a53a0367ba9c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsGradientSelcectByCrv · 按曲线渐变选择

> [rsMenu](./rsMenu) → **选择** → 按曲线渐变选择

[← 返回命令目录](/commands/)

**功能**：让一排构件由疏到密地入选。比如想让穿孔板靠近边线的地方孔更密，可以用那条边线控制哪些圆会被选中。

**调用**：在 Rhino 命令行输入 `rsGradientSelcectByCrv`（打开设置窗口）

## 界面怎么用

先指定候选物体和干扰曲线，再调选择偏移、种子和远近方向。面板下方会显示预计选中数量。

<ClientShot command file="rsGradientSelcectByCrv-zh.png" alt="rsGradientSelcectByCrv · 按曲线渐变选择" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「选择候选物体」，选中整组圆并回车。点「选择干扰曲线」，选一条或多条参考线。
2. 默认越远越容易选中。要让孔集中在边线附近，勾选「靠近曲线的物体优先」。
3. 向左调偏移增加入选机会。想换个分布，点「重新随机」。预览满意后点「确认选择」。

## 效果示例

![示意图中蓝线是干扰曲线。按默认方向，离蓝线越远，橙色圆越密。](../assets/rsGradientSelcectByCrv/example.svg)
*示意图中蓝线是干扰曲线。按默认方向，离蓝线越远，橙色圆越密。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 选择偏移 | Bias | 数值 | 0 | −50–50 | 改变整体入选概率，不指定数量。 |
| 随机种子 | Seed | 数值 | 1 | 1–999999 | 同一批物体和曲线保持设置不变，可重复同一分布。 |

**输出**：只选中预览里的对象，之后可对它们统一缩放、换色或开孔。

**备注**：距离从每个物体的包围盒中心算到最近的曲线。物体都一样远时，远近方向就没有区别。
