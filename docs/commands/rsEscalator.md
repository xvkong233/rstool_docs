# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEscalator：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/61110f96-bba2-593b-a676-74f10b97a70f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/61110f96-bba2-593b-a676-74f10b97a70f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEscalator · 自动扶梯

> [rsMenu](./rsMenu) → **建筑** → 自动扶梯

[← 返回命令目录](/commands/)

**功能**：按两点放置自动扶梯或自动人行道，生成后可在属性面板改尺寸。

**调用**：在 Rhino 命令行输入 `rsEscalator`（打开设置窗口）

## 界面怎么用

连接两个楼层选自动扶梯，长走廊选自动人行道。两个定位点只定起点和朝向，实际跨度还要看下方尺寸。

<ClientShot command file="rsEscalator-zh.png" alt="rsEscalator · 自动扶梯" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 在视口拾取起点和方向点，确定起始位置和朝向。
2. 选择“自动扶梯”或“自动人行道”。扶梯以层高控制两端高差，人行道以长度和倾斜角度控制走向。角度为 0° 时是水平人行道。
3. 选常用宽度、角度，或直接输入。按项目需要调整坑深和两端平台。
4. 看视口预览，满意后点“生成”。以后选中对象，到属性面板应用修改。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 层高 / 长度 | Floor height / Length | 长度 | 4 m / 12 m | 0.1–20000 m | 自动扶梯填写层高，自动人行道填写走带斜长。 |
| 坑深 | Pit depth | 长度 | 1.1 m | 0.1–20000 m | 起始端的下嵌深度。 |
| 平台长度 | Platform length | 长度 | 2 m | 0.1–20000 m | 两端水平过渡段长度。 |
| 宽度 | Width | 长度 | 1.2 m | 0.5–20000 m | 常用宽度随类型和倾角变化。 |
| 倾斜角度 | Angle | 角度 | 扶梯 30° / 人行道 0° | 扶梯 1–60° / 人行道 0–60° | 0° 用于水平人行道。 |

**输出**：一个可编辑的参数自动扶梯或自动人行道，包含踏步或走带、扶手、平台等对应几何。

**备注**：长度参数在面板中按米显示，常用宽度按钮按毫米显示。基点和方向点只确定起点和朝向，最终的长度与高差由参数决定。
