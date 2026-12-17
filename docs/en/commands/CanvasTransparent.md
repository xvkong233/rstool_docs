# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="CanvasTransparent: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/CanvasTrasnprant_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> CanvasTransparent

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Adjust the transparency of the Grasshopper canvas background.

![CanvasTransparent · Grasshopper canvas background is made transparent, revealing the rear Rhino viewport](../../assets/CanvasTransparent/image1.png)
*CanvasTransparent sets the Grasshopper canvas background to be transparent so that the model in the rear Rhino viewport is directly visible, making it easier to compare Rhino geometry in real time when editing components in GH*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Usage**:

1. Find the component under RSTool → Util in Grasshopper.
2. Enable Active and set the transparent area’s Width from 0 to 1. For example, 0.4 sets the width fraction to 40%. Turn Active off when you finish recording.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Active | Active | Boolean | False |  | Enable a transparent background |
| Width | Width | Number | 0.4 |  | Width of the transparent region as a percentage |

This component has no output ports.
