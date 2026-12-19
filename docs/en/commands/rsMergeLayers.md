# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMergeLayers: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e78af8f2-8ab6-5e97-bd64-b4bde30301bf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e78af8f2-8ab6-5e97-bd64-b4bde30301bf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMergeLayers · Merge Layers

> [rsMenu](./rsMenu) → **Layer** → Merge Layers

[← Back to command index](/en/commands/)

**Function**: Consolidate several layers and remove eligible empty sources. For example, combine duplicate annotation layers into the final drawing layer.

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsMergeLayers` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMergeLayers/example.svg'
</script>

## Worked example

The layer picker opens twice. Choose multiple sources first and a single destination second.

<ClientShot command :image-src="viewportImage" file="rsMergeLayers-en.png" alt="rsMergeLayers · Merge Layers" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select source layers. Include any child layers you want to consolidate explicitly.
2. Choose the destination in the second dialog, then check the layer list and inherited materials.

**Output**: Moves objects to the destination and makes it current. Parents with remaining children are kept.

**Notes**: By-layer objects can inherit the destination material. Use [rsMoveLayerObjs](./rsMoveLayerObjs) to retain source materials and layer entries.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=113669094511772&bvid=BV17MkHYKESX&cid=27394442555&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="【RhinoTips】How to merge layers with tiles in one click"></iframe>
*【RhinoTips】How to merge layers with tiles in one click*
