# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectSimilar：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9975cbcd-a5f5-5906-b310-195398687375.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9975cbcd-a5f5-5906-b310-195398687375.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectSimilar · 相似对象选择

> [rsMenu](./rsMenu) → **选择** → 相似对象选择

[← 返回命令目录](/commands/)

**功能**：先点一个样本，再按图层、几何尺寸等条件找同类物体。比如只在一层立面里找同尺寸的窗，可以先框选这一层再筛选。

**调用**：在 Rhino 命令行输入 `rsSelectSimilar`（打开设置窗口）

## 界面怎么用

面板左侧选规则，中间看样本，右侧调允许差异。下面用一个圆作样本，同一套方法也能用来找其他物体。

<ClientShot command file="rsSelectSimilar-zh.png" alt="rsSelectSimilar · 相似对象选择" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点一个有代表性的对象。要跨图层找相同大小的圆，就先框出要查的区域。
2. 勾选几何子类型和曲线长度，取消图层、颜色等无关条件。长度允许差异越小，匹配越严格。
3. 确认是替换还是追加到当前选择，再点「选择匹配对象」。

## 效果示例

![示意图中，左侧橙色圆是样本，右侧高亮的是同样大小的圆。](../assets/rsSelectSimilar/example.svg)
*示意图中，左侧橙色圆是样本，右侧高亮的是同样大小的圆。*

**输出**：选中范围内同时满足已勾选规则的对象。

**备注**：全部清除后直接确认，会选中范围内所有候选对象。若找不到对象，检查它是不是已隐藏或锁定。
