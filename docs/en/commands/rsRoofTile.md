# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRoofTile: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3a486f1f-d237-5d34-a5c5-8f0b18189a97.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3a486f1f-d237-5d34-a5c5-8f0b18189a97.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRoofTile · Generate Roof Tiles

> [rsMenu](./rsMenu) → **Architecture** → Generate Roof Tiles

[← Back to command index](/en/commands/)

**Function**: Lay pan-and-cover or flat tiles on one roof face. A reference curve controls the rows and spacing sets their density.

**Run**: Enter `rsRoofTile` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRoofTile/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsRoofTile-en.png" alt="rsRoofTile · Generate Roof Tiles" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one roof surface or a single face of a polysurface.
2. Pick one complete reference curve. Sections perpendicular to the curve locate tile rows on the roof.
3. Choose a tile type and enter spacing in document units. Check the row direction before tiling the next slope.

## Example output

![rsRoofTile basic surface selection](../../assets/rsRoofTile/image1.png)
*Command line process (step 1): Pick a piece of roof surface as the base surface for tile attachment; shown in the figure is the outline of the base surface when the reference curve has not been selected*

![rsRoofTile tile array generation results](../../assets/rsRoofTile/image2.png)
*Completed tile rows laid out from the reference curve.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Tile type | Tile type | Setting | Pan and cover | Pan and cover / flat | Choose the tile profile. |
| Tile spacing | Tile spacing | Setting | Equivalent to 0.2 m | Positive | In a millimetre file 200 means 20 cm. |

**Output**: Roof tiles laid out from the guide and spacing.
