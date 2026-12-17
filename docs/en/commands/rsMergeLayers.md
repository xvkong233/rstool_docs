# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMergeLayers: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e78af8f2-8ab6-5e97-bd64-b4bde30301bf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e78af8f2-8ab6-5e97-bd64-b4bde30301bf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMergeLayers · Merge layers

> Module: Organization & Selection / Layers

[← Back to command index](/en/commands/)

**Function**: Merge selected source layers to the target layer and delete the source layers (including objects inside the block)

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsMergeLayers` in the Rhino command line (command-line interaction).

**Workflow**:

1. Command line input rsMergeLayers
2. In the pop-up multi-layer selection dialog box, select the source layers to be merged.
3. Select target layer
4. The program moves the source layer objects into the target layer and deletes the source layer

**Notes**: If the source layer collection contains the target layer, remove the target layer from the source list first

Review the affected items, especially nested blocks and shared instances outside the selection. Scroll or copy a long list before confirming.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=113669094511772&bvid=BV17MkHYKESX&cid=27394442555&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="【RhinoTips】How to merge layers with tiles in one click"></iframe>
*【RhinoTips】How to merge layers with tiles in one click*
