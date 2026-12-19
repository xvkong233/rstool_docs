# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoSegColorToLayer: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/508e0fdc-3203-5bda-9bc3-2059e742325e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/508e0fdc-3203-5bda-9bc3-2059e742325e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoSegColorToLayer · Auto Segment Color To Layer

> [rsMenu](./rsMenu) → **Layer** → Auto Segment Color To Layer

[← Back to command index](/en/commands/)

**Function**: Map names such as wall, tree and road to consistent class colors for a segmentation image.

**Run**: Enter `rsAutoSegColorToLayer` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAutoSegColorToLayer/example.svg'
</script>

## Worked example

The example uses English names. Chinese keywords work too. Matching uses each layer’s own name and ignores geometry.

<ClientShot command :image-src="viewportImage" file="rsAutoSegColorToLayer-en.png" alt="rsAutoSegColorToLayer · Auto Segment Color To Layer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Use descriptive layer names such as Wall, Tree or Road.
2. Review old and proposed colors on the command line. Use Next Colors for groups of up to ten.
3. Existing non-black colors are preserved by default. To standardize the palette, choose Overwrite Colors, review and apply.

**Output**: Applies class colors to matching local layers. Unmatched layers keep their colors.

**Notes**: The first matching rule wins if a name contains several keywords. Black is treated as unassigned.
