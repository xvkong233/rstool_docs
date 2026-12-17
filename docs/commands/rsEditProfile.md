# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEditProfile：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/40c2e794-3e17-59b4-9adb-f66c27dff672.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/40c2e794-3e17-59b4-9adb-f66c27dff672.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEditProfile · 编辑建筑构件立面轮廓

> 模块：建筑 / 墙体与编辑

[← 返回命令目录](/commands/)

**功能**：编辑三维墙、幕墙或窗的轮廓，可用闭合曲线做异形边。

**调用**：在 Rhino 命令行输入 `rsEditProfile`（打开设置窗口）

**交互流程**：

1. 选择一件三维参数墙、幕墙或窗，也可从该对象的属性面板启动轮廓编辑。
2. 可输出当前轮廓作参考，修改后选取闭合曲线替换。也可以使用面板的绘制工具直接绘制。
3. 弧墙先选合适的轮廓基准。沿墙绘制按实际展开弧长定位，正投影视角按墙基线起终点的弦向定位。
4. 检查边界和原有洞口后确认。需要在墙体异形开口放入玻璃分格时，选择“嵌入幕墙”。

**参数**：

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 弧墙轮廓基准 | Profile reference | 选项 |  | 沿墙、正投影 | 按墙面展开图作图时选沿墙，按正立面作图时选正投影。两种方式的水平长度可能不同。 |

**输出**：更新后的参数建筑构件，或嵌入所选墙体开口的幕墙。

**备注**：直墙的沿墙与正投影基准重合。窗的轮廓可以从矩形改成拱形等闭合形状，保留适用的窗型设置。要从轮廓新建异形窗，用 [rsWindow](/commands/rsWindow) 的“轮廓建窗”。
