# <span class="rstool-command-icon rstool-command-icon--heading" title="rsBrowser：工具栏图标" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/afeb8a72-649e-5899-8d48-cbdd42019a34.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/afeb8a72-649e-5899-8d48-cbdd42019a34.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsBrowser · 摸鱼浏览器

> [rsMenu](./rsMenu) → **趣味** → 摸鱼浏览器

[← 返回命令目录](/commands/)

**功能**：在 Rhino 里打开网页，边看参考资料边操作模型。

**调用**：在 Rhino 命令行输入 `rsBrowser`（命令行交互）

<script setup>
import viewportImage from '../assets/rsBrowser/example.svg'
</script>

## 操作示意

下图示意地址栏和导航操作。再次运行同一命令就能收起浏览器。

<ClientShot command :image-src="viewportImage" file="rsBrowser-zh.png" alt="rsBrowser · 摸鱼浏览器" caption="点数字查看对应区域的用法，点图片空白处放大。" />

## 操作步骤

1. 运行 rsBrowser，点面板顶部的地址栏。
2. 输入完整网址并按 Enter。可用后退、前进和刷新继续浏览。

**输出**：显示或隐藏浏览器面板。

**备注**：加载失败时先核对地址和网络。若面板本身无法启动，检查 WebView2 Runtime。

**教学视频**：

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=115996429914522&bvid=BV1Dx6hBTEzx&cid=35758997753&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · 摸鱼浏览器（Browser）演示教学（B 站）"></iframe>
*RsTool · 摸鱼浏览器（Browser）演示教学（B 站）*
