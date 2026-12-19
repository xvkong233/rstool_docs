# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoBoxMapping：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/54bda5ce-c4c9-5793-85b3-8f1a2799a45d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/54bda5ce-c4c9-5793-85b3-8f1a2799a45d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoBoxMapping · 自动盒映射

> [rsMenu](./rsMenu) → **材质** → 自动盒映射

[← 返回命令目录](/commands/)

**功能**：给已经有贴图的墙、柱或板件统一纹理尺度。砖块太小就增大映射尺寸，木纹方向不对就旋转贴图轴。

**调用**：在 Rhino 命令行输入 `rsAutoBoxMapping`（命令行交互）

<script setup>
import viewportImage from '../assets/rsAutoBoxMapping/example.svg'
</script>

## 操作示意

同一张贴图，其他设置不变。映射尺寸加倍后，同一段墙上的图案重复次数减半。

<ClientShot command :image-src="viewportImage" file="rsAutoBoxMapping-zh.png" alt="rsAutoBoxMapping · 自动盒映射" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 选择曲面、多重曲面、挤出体或网格，回车打开参数预览。
2. 先设尺寸，再依次调整 X、Y、Z 旋转。重复的板材纹路太整齐时，试着增加随机位移。
3. 在能看见贴图的显示模式中检查结果，按回车接受。

## 参数

| 中文名 | 英文名 | 类型 | 默认值 | 范围 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 尺寸 | Size | 数值 | 首次约 1 m | 大于模型公差 | 按当前模型单位输入。 |
| 旋转 X / Y / Z | Rotation X / Y / Z | 数值 | 0° | 角度 | 依次绕映射盒自身的轴旋转。 |
| 随机位移 | Random offset | 数值 | 0 | ≥ 0 | 移动贴图原点，几何保持原位。 |

**输出**：将盒映射写入对象的第 1 个贴图通道。

**备注**：一次选择超过 200 个物体时不显示预览轴。贴图没有变化时，检查材质读取的通道和贴图重复设置。
