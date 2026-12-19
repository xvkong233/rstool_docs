# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDiagramArrowMatch: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/0b2650ad-71e2-5b26-a61b-dd766dc20f23.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/0b2650ad-71e2-5b26-a61b-dd766dc20f23.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDiagramArrowMatch · Match Diagram Arrow Style

> [rsMenu](./rsMenu) → **Drafting** → Match Diagram Arrow Style

[← Back to command index](/en/commands/)

**Function**: Choose a reference arrow and apply its linetype, width and head style to several routes at once.

**Run**: Enter `rsDiagramArrowMatch` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsDiagramArrowMatch/example.svg'
</script>

## Worked example

Select the upper reference first and then the lower target. Its bend stays in place.

<ClientShot command :image-src="viewportImage" file="rsDiagramArrowMatch-en.png" alt="rsDiagramArrowMatch · Match Diagram Arrow Style" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run and select a RSTool diagram arrow as the style source.
2. Select one or more target arrows and press Enter.
3. Review the success/failure report and inspect the updated arrows.

**Output**: Copy one RSTool diagram arrow’s style to other diagram arrows for a consistent drawing.

**Notes**: Copies width, head size/style, line style/scale, arrow placement, and taper settings. Targets are rebuilt along their own paths; the source is unchanged. Only objects carrying RSTool diagram-arrow data are recognized, not ordinary curves or geometry that has lost its metadata. Arrow groups are deduplicated and individual failures are reported. No numeric settings dialog is used.
