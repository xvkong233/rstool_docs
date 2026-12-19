# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTriRemesh: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/6f055810-df45-5255-b918-365a8a6b3136.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/6f055810-df45-5255-b918-365a8a6b3136.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTriRemesh · Tri Remesh

> [rsMenu](./rsMenu) → **Mesh** → Tri Remesh

[← Back to command index](/en/commands/)

**Function**: Redistribute faces as triangles around a target length before relaxation or other mesh edits.

**Run**: Enter `rsTriRemesh` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsTriRemesh/result.png'
</script>

## Before and after

The example targets 0.65 model units over six iterations. Triangles near the border adapt to the outline.

<ClientShot command :image-src="viewportImage" file="rsTriRemesh-en.png" alt="rsTriRemesh · Tri Remesh" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select a mesh and enter a target edge length.
2. Start with the default passes. If detail is lost, show the source and retry with a shorter target.

## Example output

![The original grid stretches around the bend.](../../assets/rsTriRemesh/image1.png)
*The original grid stretches around the bend.*

![Triangles follow the funnel after remeshing.](../../assets/rsTriRemesh/image2.png)
*Triangles follow the funnel after remeshing.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Target length | Target length | Number | Bounding box diagonal / 20 | ≥ 0.0001 | In model units. |
| Iterations | Iterations | Number | 5 | 1–20 | Extra passes usually take longer. |

**Output**: Creates a triangular mesh and hides the input.

**Notes**: The target controls overall density. Individual lengths vary.
