# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCreateDynamicComponentSamples：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e36888f9-ea67-52c9-b26e-e2ffd532e781.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e36888f9-ea67-52c9-b26e-e2ffd532e781.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCreateDynamicComponentSamples · 创建全部动态组件样例

> 模块：动态组件 / 创建

[← 返回命令目录](/commands/)

**功能**：一次生成 12 个动态组件样例，方便对照实例参数和模板里的联动关系。

**调用**：在 Rhino 命令行输入 `rsCreateDynamicComponentSamples`（命令行交互）

**交互流程**：

1. 建议先用空白文件，选定构造平面。拾取起点，或按 Enter 使用当前构造平面原点。
2. 四排样例依次展示二维家具、二维阵列家具、三维家具和联动教学。先试试默认选中的双开门。
3. 在 [动态组件面板](./rsDynamicComponent) 切换样例，修改实例参数，再到组件编辑器查看公式。

**备注**：旧版按分类创建样例的操作已合并。创建后立即使用 Rhino Undo 可撤销整组样例。
