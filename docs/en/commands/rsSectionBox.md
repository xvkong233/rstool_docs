# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSectionBox: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0672251e-b70d-524a-a184-1bf5a26464a2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0672251e-b70d-524a-a184-1bf5a26464a2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSectionBox · Section Box

> [rsMenu](./rsMenu) → **Assist** → Section Box

[← Back to command index](/en/commands/)

**Function**: Use an adjustable box to isolate a detail or cut away a corner. Select the controller to edit scope, size and cut faces in Properties.

**Run**: Enter `rsSectionBox` in the Rhino command line (command-line interaction).

## Panel guide

This is the Properties page after selecting a created box. Use the command prompts to define its footprint and height first.

<ClientShot command file="rsSectionBox-en.png" alt="rsSectionBox · Section Box" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsSectionBox in a model viewport or an active layout Detail. Use Mode to choose whether to keep or remove the volume inside.
2. Pick opposite corners of the base in the construction plane, or use 3Point to orient the base. Then pick the height along the base normal.
3. Confirm and inspect the section. Select the control box and use its Section Box Parameters to change dimensions, targets, fill and activation.

## Example output

![3D section box showing a curved roof and internal stairs](../../assets/rsSectionBox/image1.png)
*The keep-inside mode clips the display outside the box to reveal geometry such as the roof and stairs inside it.*

![The box isolates two floors on the left. Turning clipping off restores all floors on the right.](../../assets/rsSectionBox/example.svg)
*The box isolates two floors on the left. Turning clipping off restores all floors on the right.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Mode | Mode | option |  | Keep inside, cut inside | Keep the inside to isolate a detail. Cut away the inside to look into a building from outside. |
| 3Point | 3Point | option |  |  | Use three points to align the footprint with an angled wall. |
| Exclude objects | Exclude objects | option |  |  | In the control box properties, use Target to keep specific objects fully visible. |

**Output**: An editable section box that you can move, rotate and scale. Sectioning affects the associated viewport display and preserves model geometry.

**Notes**:

## Exclude objects from a box

Select the box, open Section Box Parameters in Properties, and set Targets to exclude objects. Pick the objects and apply. The exclusion list is saved in the 3dm and applies to this box. Select blocks as whole instances.

Use [rsSectionBoxToggle](/en/commands/rsSectionBoxToggle) to turn either mode on or off. Use the keep-inside mode if native Make2D needs to read the section.
