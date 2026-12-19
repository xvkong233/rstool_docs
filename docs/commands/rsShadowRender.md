# <span class="rstool-command-icon rstool-command-icon--heading" title="rsShadowRender：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bb6649d7-2f7b-55c0-af84-b8970dd5693f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bb6649d7-2f7b-55c0-af84-b8970dd5693f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsShadowRender · 建筑渲染窗口

> [rsMenu](./rsMenu) → **出图** → 建筑渲染窗口

[← 返回命令目录](/commands/)

**功能**：从当前视角出一张建筑效果图。先看白模的明暗，再调边线、投影和墙角的环境光遮蔽，最后可以把阴影单独存出来。

**调用**：在 Rhino 命令行输入 `rsShadowRender`（打开设置窗口）

## 界面怎么用

图中是渲染前的窗口。左侧留给成图，右侧可以向下滚动调整建筑风格和光影。

<ClientShot command file="rsShadowRender-zh.png" alt="rsShadowRender · 建筑渲染窗口" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 调好视角再打开窗口。渲染相机会锁定，之后旋转 Rhino 视口不会改变构图。需要重新取景时，在空闲状态再次运行命令。
2. 先用预览质量检查画面比例、边线和光影。环境贴图可以留空，使用默认环境。
3. 确定构图后提高输出尺寸与质量，点击渲染。停止会保留上次完成的图像和当前设置，等本阶段结束后可以重试。
4. 保存主图。只有勾选「另存诊断图层」才会额外导出，诊断文件重名时自动编号。

## 效果示例

![旧版建筑渲染界面示意。2.0 的分组和停止操作见下文。](../assets/rsShadowRender/image1.jpg)
*旧版建筑渲染界面示意。2.0 的分组和停止操作见下文。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 渲染质量 | Quality | 选项 |  | Preview / Medium / High / Ultra | 先预览，最后出图再调高。 |
| 输出尺寸 | Output size | 选项 |  | 1K / 2K / 4K / 6K | 按最终出图需要选择。 |
| 宽高比 | Aspect ratio | 选项 |  | 跟随视口 / 1:1 / 4:3 / 16:9 / 9:16 | 保持视口比例或改用固定比例。 |
| 边线 | Edges | 选项 |  |  | 可关闭、叠加或使用渲染边线，配合线宽和主轮廓比例控制层次。 |
| 阴影强度 | Shadow intensity | 选项 |  | 0–1 | 调整阴影深浅。 |
| 阴影柔和度 | Shadow softness | 选项 |  | 0° / 0.25° / 0.5° / 1° / 2° / 4° | 角度越大，投影的边缘越柔和。 |
| 环境光遮蔽 | Ambient occlusion | 选项 |  |  | 强度决定明暗，半径决定影响范围，质量影响细节。 |
| 环境贴图 | Environment | 选项 |  |  | 可加载外部贴图，或恢复默认环境。 |

**输出**：从当前视角渲染建筑效果图，组合材质、白模、边线、阴影和环境光遮蔽。

**备注**：快速比体量时，建议先用白模和较低的预览质量。阴影太硬就调高柔和度，墙脚和转角不够清晰再加一点环境光遮蔽。若要的是阴影曲线或填充，使用 [rsShadow](./rsShadow)。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116754558752387&bvid=BV1ymjN6YE9P&cid=39142556947&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 建筑渲染窗口（Shadow Render）演示教学（B 站）"></iframe>
*RsTool · 建筑渲染窗口（Shadow Render）演示教学（B 站）*

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116607640670567&bvid=BV1jjLS6zENC&cid=38483397032&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 建筑渲染窗口（Shadow Render）补充演示（B 站）"></iframe>
*RsTool · 建筑渲染窗口（Shadow Render）补充演示（B 站）*
