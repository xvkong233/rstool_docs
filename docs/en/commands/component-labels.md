# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Component Labels: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ComponentLabels_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Component Labels

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Displays floating name labels next to Grasshopper components and supports exception configuration.

![Actual display effect of Component Labels: On the Grasshopper canvas after CanvasTransparent, a line of gray English/Chinese labels describing the purpose of the operator floats above each operator - you can see from left to right and top to bottom Define 5 points / Range / Interpolate points / Display colored points / Define 3 colors / Color Swatch / Color / Interpolate colours. These labels are arranged in two lines, just covering the description text of the operator. Their position can be hovered Display → Draw Icons adjustment in menu or Grasshopper](../../assets/ComponentLabels/image1.png)
*When Component Labels is turned on: a line of gray comments appears at the top of each operator on the canvas to explain its function.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Usage**:

1. Place Component Labels from RSTool → Util. Labels start enabled. Double-click the component to toggle them.
2. To skip specific components, connect a list of their names to Exceptions (E).
3. Right-click and turn on Use Default Exceptions to skip controls such as Panel, Scribble, Sketch, Button and Boolean Toggle.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Exceptions | E | Text list | Optional |  | List of component names to exclude |

Labels appear directly on the canvas. Enable Clear Labels when Inactive in the context menu to remove them when you switch the component off.
