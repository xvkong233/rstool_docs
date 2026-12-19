# <span class="rstool-command-icon rstool-command-icon--heading" title="rsCreateDynamicComponent: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/634b8d4b-4d24-553a-a675-68a6018890d0.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/634b8d4b-4d24-553a-a675-68a6018890d0.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsCreateDynamicComponent · Create Dynamic Component

> [rsMenu](./rsMenu) → **Dynamic Components** → Create Dynamic Component

[← Back to command index](/en/commands/)

**Function**: Combine modeled frames, leaves and handles into an adjustable door, or assemble existing dynamic components into a larger reusable component.

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsCreateDynamicComponent` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsCreateDynamicComponent/example.svg'
</script>

## Worked example

Keep independently adjustable parts selectable. The dashed outline marks the assembled instance and the lower left point is its origin.

<ClientShot command :image-src="viewportImage" file="rsCreateDynamicComponent-en.png" alt="rsCreateDynamicComponent · Create Dynamic Component" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Name and position the parts. Check the X and Y axes of the active construction plane.
2. Pick the parts or existing components. Set an origin or press Enter to use the minimum bounding corner in construction-plane coordinates.
3. Open [rsDynamicComponent](./rsDynamicComponent), inspect the hierarchy and link parameters to dimensions or rotations.
4. Validate and save. Change the width in Options and inspect the frame and handles.

**Output**: Creates a template and an instance that replaces the selected parts.

**Notes**: See the [guide](./rsDynamicComponentGuide). Create reusable subcomponents separately before assembling them.

## Dynamic block library

Download the [dynamic block library on Baidu Netdisk](https://pan.baidu.com/s/5_tgykYbh9xkF08OD11ZPkw) and inspect existing nodes and parameters as a starting point.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=117128455790433&bvid=BV1sQ8A6FECp&cid=41104969276&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · Yes! Rhino also has dynamic components! (Site B)"></iframe>
*RsTool · Yes! Rhino also has dynamic components! (Site B)*
