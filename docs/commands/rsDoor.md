# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDoor：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f3c2c7de-4af3-5caf-966a-20ea0656ec1d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f3c2c7de-4af3-5caf-966a-20ea0656ec1d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDoor · 门（二维／三维）

> [rsMenu](./rsMenu) → **建筑** → 门（二维／三维）

[← 返回命令目录](/commands/)

::: info 2.0 说明

二维和三维门统一在此绘制；旧 rsDoor2D 名称不再是独立入口。

[查看 2.0 命令变化与对照](/commands/v2)

:::

**功能**：在平面墙或三维墙上连续放门，也可以在三维幕墙上按分格装玻璃门。门的位置和尺寸改变时，墙洞会跟着更新。

**调用**：在 Rhino 命令行输入 `rsDoor`（打开设置窗口）

## 界面怎么用

图中选了三维。比如转角旁要装一扇 900 mm 的单开门，先点净宽 900，再把沿墙定位改成垛宽，设为 200 mm。移动鼠标，确认墙垛留在转角这一侧。

<ClientShot command file="rsDoor-zh.png" alt="rsDoor · 门（二维／三维）" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 不用先选墙。保留“自动”，把鼠标移到目标墙上。平面和模型重叠时，固定为二维或三维。
2. 选门型和净宽。三维门可向下滚动设置门高和门底位置。需要改变开门方向时，按当前门型调整墙侧、铰链侧或推拉方向。
3. 要离转角留出固定距离，选“垛宽”。要让洞口中心对齐轴线上的尺寸，选“距起点”或“距终点”，再选“中心”。
4. 在视口检查预览，单击放置。继续点下一处，完成后按 Esc，已经放好的对象会保留。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 绘制用途 | OutputMode | enum | 自动 | 自动 / 二维 / 三维 | 自动识别鼠标附近的墙体；也可固定维度。 |
| 门型 | Door type | 选项 | 单开 | 单开 / 双开 / 门洞 / 推拉 / 旋转门 | 门洞只留开口。普通墙上的旋转门采用中轴门，三维幕墙上采用四翼玻璃旋转门。 |
| 门宽 | Width | double | 900 mm | 须满足墙端和相邻洞口净空 | 可点常用净宽按钮。 |
| 沿墙定位 | PositionMode | enum | 鼠标 | 鼠标 / 距起点 / 距终点 / 垛宽 | 距起终点按墙轴线量取，可将中心、近边或远边对齐。垛宽量到洞口近边。 |
| 定位距离／墙垛宽 | PositionDistance | group | 1000 mm / 100 mm | 按墙长和洞口净空校验 | 垛宽从鼠标所在外露墙侧最近墙端或净转角量取；曲墙沿墙侧弧长。 |
| 门扇样式 | Door leaf | 选项 | 按宿主 | 按宿主 / 实心 / 窄框玻璃 | 三维模式按宿主选择时，幕墙默认用玻璃门扇。门洞和旋转门不显示此项。 |
| 幕墙定位 | Curtain layout | 选项 | 按幕墙分格 | 按幕墙分格 / 自定义宽度 | 需要跨多个分格的入口时，选自定义宽度。 |
| 开启角或转角 | Swing or rotation | 选项 |  | 随门型显示 | 二维平开门用开启角控制门扇示意，旋转门可设置转角。 |
| 三维门高与门底 | Height and sill | 长度 | 2100 mm / 0 | 墙体可用高度内 | 检查门顶是否超出墙体。 |

**输出**：独立参数门及其墙体洞口。

**备注**：选中已有洞口，可在 Rhino 属性中调整位置。需要居中或等距排列时，先检查预览，再点“应用修改”。移动或删除洞口对象时，墙体会跟着更新。
