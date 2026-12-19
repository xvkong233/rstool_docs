# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAssignLayerMaterialToObj: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/156d11bf-f2ff-517c-907e-11cc75903b06.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/156d11bf-f2ff-517c-907e-11cc75903b06.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAssignLayerMaterialToObj · Assign Layer Material To Object

> [rsMenu](./rsMenu) → **Layer** → Assign Layer Material To Object

[← Back to command index](/en/commands/)

**Function**: Keep a chair’s finish when moving it to another layer by assigning its current layer material directly to it first.

**Run**: Enter `rsAssignLayerMaterialToObj` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAssignLayerMaterialToObj/example.svg'
</script>

## Worked example

Both objects start with oak inherited from A. Only the left one switches to a direct assignment.

<ClientShot command :image-src="viewportImage" file="rsAssignLayerMaterialToObj-en.png" alt="rsAssignLayerMaterialToObj · Assign Layer Material To Object" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select the objects and press Enter. The default scope includes selected objects with by-layer materials.
2. Expand to all objects on affected layers only if needed. Review unselected, shared, hidden and locked counts.
3. Choose Apply and inspect the material source in Properties.

**Output**: Matching objects use direct material assignments. Geometry and layers stay in place.

**Notes**: Expanded scope includes layers of nested block contents. Changes to shared members affect other instances.
