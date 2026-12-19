# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDynamicComponent：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/abde5546-eeca-5c8e-b95f-68a25ea6b9af.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/abde5546-eeca-5c8e-b95f-68a25ea6b9af.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDynamicComponent · 动态组件面板

> [rsMenu](./rsMenu) → **动态组件** → 动态组件面板

[← 返回命令目录](/commands/)

**功能**：选一扇动态门，可以直接改宽度、开门，也可以进入模板里设置把手怎么跟着门扇动。前者用「组件选项」，后者用「组件编辑器」。

**调用**：在 Rhino 命令行输入 `rsDynamicComponent`（打开设置窗口）

## 界面怎么用

下面是内置双开门教学模板。切换两个标签，对比修改当前实例和编辑共享模板的区别。

<ClientShot command file="rsDynamicComponent-zh.png" alt="rsDynamicComponent · 动态组件面板" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 先选一个动态组件实例。没有现成组件，可以在空白文档里运行 [rsCreateDynamicComponentSamples](./rsCreateDynamicComponentSamples)。
2. 在「组件选项」改门总宽，按回车。观察单扇宽跟着更新，再试试「开关门」。
3. 想改规则时进入「组件编辑器」，展开左门扇并点左把手，查看父子关系和缩放继承。检查公式后保存模板。

**输出**：选项修改所选实例，保存模板会更新当前文档中共用该模板的实例。

**备注**：批量编辑时选择同一模板的实例。只想让一扇门使用新规则时，先点「另存为独立模板」。
