# <span class="rstool-command-icon rstool-command-icon--heading" title="rsLayFlat: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/7937c930-6974-54de-a8f6-ad6aefe49344.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/7937c930-6974-54de-a8f6-ad6aefe49344.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsLayFlat · Lay Flat

> [rsMenu](./rsMenu) → **Transform** → Lay Flat

[← Back to command index](/en/commands/)

**Function**: Pick the face that should sit underneath a part and lay the part on the current construction plane.

**Run**: Enter `rsLayFlat` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsLayFlat/example.svg'
</script>

## Worked example

This example has a flat base. An inclined construction plane produces an inclined placement.

<ClientShot command :image-src="viewportImage" file="rsLayFlat-en.png" alt="rsLayFlat · Lay Flat" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Check the active construction plane.
2. Pick a supporting face on a Brep, surface, extrusion, mesh or SubD. Pick an individual mesh face.
3. Review orientation. Curved faces use the normal at the picked location.

## Example output

![Rhino Perspective viewport: a tilted and suspended cube block at the top, and the same block lying flat on the ground below. The black arrow in the middle points from top to bottom to indicate the flat laying process of rsLayFlat](../../assets/rsLayFlat/image1.png)
*Figure 1: rsLayFlat flat lay effect. Rhino Perspective viewport (upper left corner Perspective Label, red and green coordinate axes in the lower left/lower right corner) There are two identical cube blocks: the upper one is a white + light gray square that is tilted in space (not in a horizontal posture), and the lower one is the same block that has been automatically calculated according to the target surface specified by the user. The support point and plane method are rotated backwards and flattened - the white top surface is horizontally upward, the gray front is vertically on the ground, and the whole is straight and horizontal; there is a black arrow in the middle of the viewport pointing downward from above, marking the process of "tilt → flat". The command flow is: Select the target surface on the object → Automatically calculate the support point and surface normal → Rotate and flatten the object to the surface*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Flatten the object according to the specified face

**Notes**: Reference objects, reference objects, and geometry within block definitions cannot be flattened.
