# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFaceCamera: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/5d0fdd71-0009-5de1-a608-13e7ec289344.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/5d0fdd71-0009-5de1-a608-13e7ec289344.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFaceCamera · Face Camera

> [rsMenu](./rsMenu) → **View** → Face Camera

[← Back to command index](/en/commands/)

**Function**: Turn flat tree or person cutouts towards the active camera. Rotation around world Z keeps them upright.

**Run**: Enter `rsFaceCamera` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsFaceCamera/example.svg'
</script>

## Worked example

Plan view. Orange shows facing direction. Run again for a different camera.

<ClientShot command :image-src="viewportImage" file="rsFaceCamera-en.png" alt="rsFaceCamera · Face Camera" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Activate and frame the destination view.
2. Select surfaces, Breps, meshes or blocks with a distinct front and confirm.
3. Check the cutouts from the camera. Horizontal faces lack a horizontal normal component to orient.

**Output**: Rotate selected objects to face the current view camera (horizontal in-plane alignment only)

**Notes**: Rotates in the plane only around the world Z axis; based on the bottom center point of the bounding box and the normal direction; applies to Brep/Mesh/Tiles (InstanceReference)
