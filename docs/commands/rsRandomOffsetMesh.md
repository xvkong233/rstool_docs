# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomOffsetMesh：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/91967b83-0b41-501d-b343-47fa884b966c.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/91967b83-0b41-501d-b343-47fa884b966c.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomOffsetMesh · 随机偏移网格

> [rsMenu](./rsMenu) → **网格** → 随机偏移网格

[← 返回命令目录](/commands/)

**功能**：给同一张网格里的每个面分配不同的偏移量，做出高低错落的表皮。一个 Ngon 按一个单元处理。

**调用**：在 Rhino 命令行输入 `rsRandomOffsetMesh`（打开设置窗口）

## 界面怎么用

先选网格，再设厚度范围和方向。想做凸起的板块就打开生成实体，只要表层就关掉。

<ClientShot command file="rsRandomOffsetMesh-zh.png" alt="rsRandomOffsetMesh · 随机偏移网格" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 点「选取物体」，在 Rhino 中选择一张或多张网格并回车。
2. 设置上下限和偏移方向。若凸起朝里，检查面法线或反向。
3. 检查侧面和折角的预览，再点「生成」。

## 效果示例

![同一张网格逐面沿正法线偏移，范围为 0.05 到 0.9 个模型单位。侧壁让高低差更明显。](../assets/rsRandomOffsetMesh/result.png)
*同一张网格逐面沿正法线偏移，范围为 0.05 到 0.9 个模型单位。侧壁让高低差更明显。*

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 最小 / 最大厚度 | Min / max thickness | 数值 | 0.1 / 1 m | 0 ≤ 最小 ≤ 最大 | 做实体时最大厚度要大于 0。 |
| 偏移方向 | Direction | 选项 | 法线正面 | 正面 / 反面 / 居中 | 居中时厚度平分到两侧。 |
| 生成实体 / UnweldMesh | Solid / UnweldMesh | 选项 | 开 / 开 | 开 / 关 | 前者封侧壁，后者保留硬边。 |

**输出**：生成成组的新对象，保留原网格。

**备注**：需要整张曲面作为一个单元随机偏移时，改用 [rsRandomOffsetSrf](./rsRandomOffsetSrf)。
