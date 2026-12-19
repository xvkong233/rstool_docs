# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCreateDynamicComponentSamples：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e36888f9-ea67-52c9-b26e-e2ffd532e781.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e36888f9-ea67-52c9-b26e-e2ffd532e781.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCreateDynamicComponentSamples · 创建动态组件示例

> [rsMenu](./rsMenu) → **2.0 与工具列** → 创建动态组件示例

[← 返回命令目录](/commands/)

**功能**：一次放入 12 个可编辑的教学样例，试着改变门宽、抽屉数量或楼梯总高，观察其他构件怎么跟着变。

**调用**：在 Rhino 命令行输入 `rsCreateDynamicComponentSamples`（打开设置窗口）

## 界面怎么用

图中是生成后选中双开门样例的组件选项。试试把开启角度改成 45°。

<ClientShot command file="rsCreateDynamicComponentSamples-zh.png" alt="rsCreateDynamicComponentSamples · 创建动态组件示例" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 建议先用空白文件，选定构造平面。拾取起点，或按 Enter 使用当前构造平面原点。
2. 四排样例依次展示二维家具、二维阵列家具、三维家具和联动教学。先试试默认选中的双开门。
3. 在 [动态组件面板](./rsDynamicComponent) 切换样例，修改实例参数，再到组件编辑器查看公式。

**输出**：一次生成 12 个动态组件样例，方便对照实例参数和模板里的联动关系。

**备注**：旧版按分类创建样例的操作已合并。创建后立即使用 Rhino Undo 可撤销整组样例。
