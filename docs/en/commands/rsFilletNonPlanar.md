# <span class="rstool-command-icon rstool-command-icon--heading" title="rsFilletNonPlanar: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c7a39330-49d7-59a1-94b9-b80b722d2dfa.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c7a39330-49d7-59a1-94b9-b80b722d2dfa.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsFilletNonPlanar · Fillet Non Planar

> [rsMenu](./rsMenu) → **Curve** → Fillet Non Planar

[← Back to command index](/en/commands/)

**Function**: Round a corner between curves at different elevations. The command trims the ends and adds a spatial transition tangent to both curves.

**Run**: Enter `rsFilletNonPlanar` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsFilletNonPlanar/image2.png'
</script>

## Viewport example

Enter a radius, then pick the two ends. The red curve is the new transition. **Both inputs are trimmed. Duplicate them first to keep the originals.**

<ClientShot command :image-src="viewportImage" file="rsFilletNonPlanar-en.png" alt="rsFilletNonPlanar · Fillet Non Planar" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Enter a radius larger than the model tolerance.
2. Pick two different open curves close to the ends you want to connect.
3. Inspect the transition from the side. If it turns the wrong way, undo and pick the ends again.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Fillet radius | Fillet radius | Number | Initially 1 | Above document tolerance | Use model units. Reduce the radius if there is too little length near a picked end. |

**Output**: Two trimmed curves and a separate NURBS transition.

**Notes**: The radius controls a fillet in the projection plane. The 3D transition adjusts for height differences, so its radius can vary. Parallel tangents cannot define the projection plane.
