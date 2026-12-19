# <span class="rstool-command-icon rstool-command-icon--heading" title="rsStairMake2D: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/af4c5c1e-7f18-55d3-9069-a620b9b99b59.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/af4c5c1e-7f18-55d3-9069-a620b9b99b59.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsStairMake2D · Stair Make2D

> [rsMenu](./rsMenu) → **Architecture** → Stair Make2D

[← Back to command index](/en/commands/)

**Function**: Generate a 2D projection of the 3D stair for elevations or axonometric drawings.

**Run**: Enter `rsStairMake2D` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsStairMake2D/example.svg'
</script>

## Worked example

Compare the input on the left with the result on the right. Select the markers for details.

<ClientShot command :image-src="viewportImage" file="rsStairMake2D-en.png" alt="rsStairMake2D · Stair Make2D" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Set the viewport to the desired projection.
2. Exit grip or subobject selection and select the whole 3D stair.
3. Check the view and hidden-line settings in Rhino Make2D and generate the linework.

**Notes**: The parametric object stays editable. Repeat the operation after design changes to update the drawing.

Switch to 2D in stair Properties for an editable plan representation. Use this command in the desired view for separate drawing curves.
