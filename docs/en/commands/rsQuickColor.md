# <span class="rstool-command-icon rstool-command-icon--heading" title="rsQuickColor: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e7a2a448-616d-5139-a1e8-90bd4a7b515d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e7a2a448-616d-5139-a1e8-90bd4a7b515d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsQuickColor · Quick Color

> [rsMenu](./rsMenu) → **Material** → Quick Color

[← Back to command index](/en/commands/)

**Function**: Test a palette on massing models. Target an object to recolor one building or a layer to coordinate a whole group.

**Run**: Enter `rsQuickColor` in the Rhino command line (opens a settings window).

## Panel guide

Templates sit above the swatches. Set the targets and options at the bottom before clicking a swatch to apply it.

<ClientShot command file="rsQuickColor-en.png" alt="rsQuickColor · Quick Color" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Preselect objects and open the palette, or click a swatch and pick objects at the prompt.
2. Choose objects, layers or both as the target.
3. Clear combined mode and left-click a color for display only or right-click for material only. Leave combined mode on to change both.

## Example output

![Compare colors on massing geometry. Check which other objects follow the same layer before recoloring it.](../../assets/rsQuickColor/image1.png)
*Compare colors on massing geometry. Check which other objects follow the same layer before recoloring it.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Transparency | Transparency | Number | 0 | 0–100 | From opaque at 0 to transparent at 100. Apply the material for transparency. |

**Output**: Updates display color, material or both on the target objects or layers.

**Notes**: If shaded and rendered views differ, check both sources. Direct object assignments take precedence over layer settings.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&aid=116754642639698&bvid=BV1U6jN6MELo&cid=39143082515&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool ·Quick Color Demonstration Teaching (Bilibili)"></iframe>
*RsTool ·Quick Color Demonstration Teaching (Bilibili)*
