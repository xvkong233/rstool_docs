# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="TweenColor: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/TweenColor_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> TweenColor

> Module: Grasshopper Components / Color

[← Grasshopper component index](./grasshopper)

**Function**: Linearly interpolates between two colors.

**Usage**:

1. Find the component under RSTool → Color in Grasshopper.
2. Connect two colors to ColorA and ColorB, then adjust t with a 0–1 slider. For a gradient, feed a list of evenly spaced values into t.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| ColorA | ColorA | Color | White |  | Starting color |
| ColorB | ColorB | Color | Orange |  | Ending color |
| t | t | Number | 0.5 |  | Interpolation factor |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| ColorOut | ColorOut | Color | Interpolated color |
