# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPaintBucket：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e58e31b3-fb14-56da-9e8b-ebe8af789907.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e58e31b3-fb14-56da-9e8b-ebe8af789907.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPaintBucket · 油漆桶

> [rsMenu](./rsMenu) → **材质** → 油漆桶

[← 返回命令目录](/commands/)

**功能**：点一件物体吸取它的材质，再连续点其他物体就能刷上同一种材质。比如给一排柜门换木饰面，只需要吸取一次。

**调用**：在 Rhino 命令行输入 `rsPaintBucket`（命令行交互）

<script setup>
import viewportImage from '../assets/rsPaintBucket/example.svg'
</script>

## 操作示意

示意图中左边第一块是材质来源，另外两块是目标。视口光标和命令行会提示当前是吸取还是涂刷。

<ClientShot command :image-src="viewportImage" file="rsPaintBucket-zh.png" alt="rsPaintBucket · 油漆桶" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 直接点材质来源。可以点曲面、多重曲面、挤出体、网格、SubD 或图块，不支持框选。
2. 确认材质名后逐个点目标。换另一种材质时选「重新吸取」，再点新的来源。
3. 按 Enter 或 Esc 结束。两种方式都保留已刷的材质，想恢复时用 Rhino 撤销。

**输出**：普通物体整件赋材质。点击嵌套图块内部会修改对应的共享块定义。

**备注**：**同一块定义的其他实例也会一起换材质。** 只想修改一个实例，先让它使用独立定义。锁定、只读、链接或外部引用内容可能无法涂刷。

吸取时会读取点击位置实际使用的材质，包括继承的材质和可识别的面材质。只有默认材质时请换一个来源。涂刷会保留目标原有的贴图映射，纹理比例不合适时可用 [rsAutoBoxMapping](./rsAutoBoxMapping)。
