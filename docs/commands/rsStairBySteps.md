# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairBySteps：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4e7e5cd7-0486-5b50-ba2c-79bfb9335edf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4e7e5cd7-0486-5b50-ba2c-79bfb9335edf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairBySteps · 按步数生成楼梯

> [rsMenu](./rsMenu) → **建筑** → 按步数生成楼梯

[← 返回命令目录](/commands/)

**功能**：按画好的踏步线切分水平基础面，沿参考线排出高低，生成踏步和扶手侧板。适合踏步不等宽、边缘不规则的楼梯。

![参数化楼梯生成示意图](../assets/rsStairBySteps/image1.png)
*基础面限定外形，踏步线决定每一级的位置。 图中为旧版效果示例，新面板见下方。*

**调用**：在 Rhino 命令行输入 `rsStairBySteps`（打开设置窗口）

## 界面怎么用

适合已经画好每级踏步分界线的楼梯。把平面轮廓做成一张水平面，让每条踏步线穿过它，再画一条从楼下指向楼上的参考线。

<ClientShot command file="rsStairBySteps-zh.png" alt="rsStairBySteps · 按步数生成楼梯" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选一张水平基础面，保留需要的裁剪边界和孔洞。
2. 选 1 到 256 条踏步线，检查每条线是否完整穿过基础面。
3. 沿上楼方向选择一条同高的开放参考线，让它从头到尾穿过基础面。
4. 输入层高等尺寸，根据预览决定是否翻转参考线。指定踏步和扶手材质，点应用。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 层高 | FloorHeight | double | 4 | 0.001~10000 | 步进 0.1，单位：米 |
| 扶手高度 | HandrailHeight | double | 1.1 | 0.001~10000 | 步进 0.1，单位：米 |
| 踏板厚度 | StepHeight | double | 0.15 | 0.001~10000 | 步进 0.01，单位：米 |
| 底部高度 | BottomHeight | double | 0.4 | 0~10000 | 步进 0.01，单位：米 |
| 翻转参考线 | FlipGuide | bool | false | true\|false | 翻转踏步参考线方向 |
| 是否成组 | Group | 设置 | 开启 | 开 / 关 | 方便一起移动踏步和侧板。 |
| 部件材质 | Materials | 设置 | 不指定 | 踏步、扶手／侧板 | 两组部件可分别指定。 |

**输出**：踏步和扶手侧板几何，可按需要成组。

**备注**：如果提示无法识别楼梯侧边，先检查参考线和基础面是否同高，再把参考线两端延伸到面外。只想按层高、踏宽快速排楼梯，可用 [rsMultiFlightStairs](./rsMultiFlightStairs)。
