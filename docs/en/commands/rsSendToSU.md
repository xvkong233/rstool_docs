# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSendToSU: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e313c33d-c519-597d-a167-cea2c7c8ab5e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e313c33d-c519-597d-a167-cea2c7c8ab5e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSendToSU · Send Model to SketchUp

> [rsMenu](./rsMenu) → **Assist** → Send Model to SketchUp

[← Back to command index](/en/commands/)

**Function**: Send selected geometry to SketchUp as layer-organized components. The companion extension can send models back to Rhino.

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsSendToSU` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSendToSU/example.svg'
</script>

## Worked example

Test a small selection containing blocks and check nesting in SketchUp before a larger transfer.

<ClientShot command :image-src="viewportImage" file="rsSendToSU-en.png" alt="rsSendToSU · Send Model to SketchUp" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. The first run checks the companion extension for SketchUp 2022 through 2027. Save your work and restart SketchUp if prompted after an update.
2. Preselect objects or pick them when prompted. Individual objects become components grouped by layer, while existing blocks retain shared definitions and nesting.
3. Check the transfer status. If the receiver is busy, wait until it is idle before considering another send.
4. To go the other way, use RSTool Rhino-SU Sync → Send model to Rhino in the SketchUp Extensions menu.

**Output**: Send selected objects to SketchUp organized by layer and component, or send geometry back to Rhino.

**Notes**: For manual setup, use [rsToolLocation](./rsToolLocation) to open the plug-in folder, install the supplied `RSTool-RhinoSUSync.rbz` in SketchUp Extension Manager and reopen SketchUp. To save an SKP file, use [rsSuExport](./rsSuExport).

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117049552608868&bvid=BV1EMuH6SEdt&cid=40663515751&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Send model to SketchUp (Send to SketchUp) demonstration tutorial (Bilibili)"></iframe>
*RsTool · Send model to SketchUp (Send to SketchUp) demonstration tutorial (Bilibili)*
