# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSetCamera：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/88ffefbc-f685-5f5e-87b8-680d0ab2d03d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/88ffefbc-f685-5f5e-87b8-680d0ab2d03d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSetCamera · 设置相机

> [rsMenu](./rsMenu) → **视角** → 设置相机

[← 返回命令目录](/commands/)

**功能**：把镜头放到人站立的位置，指定看向哪里，再调整画面宽度和竖向构图。做街景时可切到两点透视保持建筑竖线竖直。

**调用**：在 Rhino 命令行输入 `rsSetCamera`（打开设置窗口）

## 界面怎么用

示例从 1.7 米眼高看向入口。要看得更宽，先调水平视野角，站位可以不动。

<ClientShot command file="rsSetCamera-zh.png" alt="rsSetCamera · 设置相机" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「拾取相机落脚点」，先选地面物体，再在它上面点站位。
2. 点「拾取目标点」，在立面上点希望画面中心对准的位置。
3. 调眼高、视野角和投影。检查预览，点「应用」。

## 效果示例

![机位不动，右侧视野角更大，纳入画面的范围更宽。](../assets/rsSetCamera/example.svg)
*机位不动，右侧视野角更大，纳入画面的范围更宽。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 投影类型 | ProjectionMode | list | Perspective (透视) | Perspective/TwoPointPerspective (透视/两点透视) | 通过 AddOption 切换；记忆上次 (_lastProjectionMode) |
| 眼高 | Eye height | 数值 | 1.70 m | ≥ 0 | 相机相对落脚点的高度。 |
| 水平视野角 | Horizontal field of view | 数值 | 随镜头 | 0°–180° 之间 | 角度越大，纳入画面的范围越宽。 |
| 朝向与俯仰 | Heading and pitch | 选项 | 按目标计算 | 面板可调 | 俯仰与目标高度联动。 |
| 横滚 | Roll | 选项 | 随视图 | 普通透视 | 两点透视锁定竖直。 |

**输出**：更新当前视口的相机和投影。

**备注**：两点透视的目标不能在相机正上方或正下方。
