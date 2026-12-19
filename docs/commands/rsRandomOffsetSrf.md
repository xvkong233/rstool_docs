# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomOffsetSrf：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a7e47a26-fbc0-5f9b-a4ba-2c0bcf75fefe.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a7e47a26-fbc0-5f9b-a4ba-2c0bcf75fefe.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomOffsetSrf · 随机偏移曲面

> [rsMenu](./rsMenu) → **曲面** → 随机偏移曲面

[← 返回命令目录](/commands/)

**功能**：让一组面板沿各自法线错落起伏。适合在幕墙或装饰墙上试几种进深，也可以把偏移结果做成有厚度的实体。

**调用**：在 Rhino 命令行输入 `rsRandomOffsetSrf`（打开设置窗口）

## 界面怎么用

每个对象取一个随机厚度。想让每块板独立变化，先确保它们是独立对象。

<ClientShot command file="rsRandomOffsetSrf-zh.png" alt="rsRandomOffsetSrf · 随机偏移曲面" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「选取物体」，选择曲面或多重曲面，按 Enter 返回面板。
2. 按模型单位设置最小和最大厚度。先选法线正面预览，方向不对时检查原面的法线。
3. 检查侧边是否需要封闭、转角能否接上。核对成功数量，点「生成」。

## 效果示例

![实算示例。15 块平面分别给定不同厚度并向法线正面偏移。颜色用来区分各块实体。](../assets/rsRandomOffsetSrf/result.png)
*实算示例。15 块平面分别给定不同厚度并向法线正面偏移。颜色用来区分各块实体。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 最小／最大厚度 | Minimum / maximum | 数值 | 0.1 / 1 m | 最小值大于 0，最大值不小于最小值 | 初始值按模型单位换算。设成同一个值可统一厚度。 |
| 偏移方向 | Direction | 选项 | 法线正面 | 正面、反面、两侧居中 | 法线混乱时先用 Dir 检查方向。 |
| 生成实体／延伸曲面 | Solid / extend | 选项 | 均开启 | 可分别关闭 | 前者尝试封边，后者延伸相邻面处理接缝。 |

**输出**：保留原对象，成组写入成功偏移的曲面或实体。

**备注**：两侧居中时填的是总厚度。例如填 20 毫米，原面两边各偏 10 毫米。在同一个窗口反复预览时，同一对象的随机取值比例保持稳定。
