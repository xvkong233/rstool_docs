# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEarth：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f4eab1f0-073b-5baf-9472-90c7e8549097.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f4eab1f0-073b-5baf-9472-90c7e8549097.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEarth · 下载地形

> [rsMenu](./rsMenu) → **场地与地形** → 下载地形

[← 返回命令目录](/commands/)

::: info 2.0 说明

2.0 使用 RSTool 客户端承载面板，请先保持客户端运行并登录。

[查看 2.0 命令变化与对照](/commands/v2)

:::

项目基准和补下载图层的用法见[地形下载](/client/terrain-download)。

<span id="地图与范围"></span>

<span id="质量与项目基准"></span>

<span id="token、建筑与日志"></span>

**功能**：在地图上框选项目周边，把地形和卫星影像带回当前 Rhino 模型，也能一起生成周边建筑。

**调用**：在 Rhino 命令行输入 `rsEarth`（打开设置窗口）

## 界面怎么用

在 Rhino 运行命令后，去 RSTool 客户端的「地形下载」操作。左侧地图找位置，右侧设置下载范围和精度。图中插件已连接，还需要打开模型。

<ClientShot file="terrain-map.png" alt="rsEarth · 下载地形" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 打开 Rhino 模型，在客户端右上角确认目标文档。第一次使用，先去 [Mapbox](https://www.mapbox.com/) 注册账号，复制以 pk. 开头的公开访问令牌，填入「Mapbox Token」。
2. 搜索项目位置，点「绘制范围」，在地图上框出需要的区域。先用小范围、低质量试一次。
3. 按需开启「生成 3D 建筑（OSM）」，点「开始生成」。回 Rhino 检查地形位置和范围。
4. 要接着做相邻地块，点选区四周的箭头平移一格，沿用同一项目原点再生成。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 质量 | Quality | 选项 | 低 | 低、中、高 | 大范围先试低质量，重点地块再提高。 |
| 初始瓦片预算 | Initial tile budget | 选项 | 20 | 20 / 60 / 100 | 数值越大，通常需要下载的数据越多。 |
| 生成 3D 建筑 | 3D buildings | 选项 | 关闭 | OSM | 道路、水域、绿地和建筑的完整程度取决于当地数据。 |

**输出**：在选中的 Rhino 文档生成地形和影像，按选项加入周边地物。

**备注**：「开始生成」是灰色时，依次检查目标文档、Mapbox Token 和地图选区。分享截图时保持令牌隐藏。
