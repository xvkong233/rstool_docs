# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Linked C#：GH 组件图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LinkedCSharp_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Linked C#

> 模块：GH组件 / Developer

[← 返回 Grasshopper 组件目录](./grasshopper)

**功能**：从本地 C# 文件运行自定义 Grasshopper 逻辑。脚本定义端口，成功编译并通过必要确认后更新组件。

![Linked C# 右键菜单中的源文件操作](../assets/linked-csharp/image1.png)
*早期源文件菜单。当前组件还会显示正在运行的源码、最近同步时间和待确认的端口变化。*

**使用步骤**：

1. 在 Grasshopper 中从 RSTool → Developer 分组拖入此组件。
2. 右键选择 Create Source Template… 生成 .cs 模板，或者用 Select Source File… 绑定已有的可信脚本。
3. 在由 LinkedScript 派生的 Script 类中，用 GhInput、GhOutput 声明端口，在 Run() 中编写求解逻辑。
4. 开启 Watch Source File 后，保存文件会尝试编译并同步兼容端口。也可用 Reload Now 手动重载。使用菜单上的 Running、Synced 和 Watching 检查状态。
5. 当组件显示「待确认端口」时，打开「查看端口变化并应用…」检查受影响的连线与保存值，确认后应用。

## 输入端口

> 输入和输出由脚本定义，具体端口以当前加载的脚本为准。

输入和输出随脚本定义。端口 ID 是 GhInput 和 GhOutput 的第一个字符串参数。只改名称、简称、说明或顺序时，保留原 ID 可以保留对应连线。端口含义、数据类型或单项／列表／数据树访问方式变化时，给它分配新 ID。

## 外部文件和内嵌副本

组件会随 GH 文件保存最近成功同步的外部源码副本。选择「使用内嵌副本」后，组件运行内嵌版本，暂停监听外部文件。外部文件缺失时可以回退到内嵌副本。要恢复外部同步，选择现有的源文件，或在原路径可用时切回外部版本。

## 编译和依赖

编译出错时，最近成功的脚本和端口会继续保留。若需 NuGet 依赖，在源码中声明包名和明确版本，通过 Restore NuGet Packages… 确认下载。视频展示了使用外部编辑器修改定义的流程，编写新脚本时以当前组件生成的模板为准。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117139411310006&bvid=BV1gB826ZERJ&cid=41164472955&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 我该怎么用AI帮我在Grasshopper中提效？（B 站）"></iframe>
*RsTool · 我该怎么用AI帮我在Grasshopper中提效？（B 站）*
