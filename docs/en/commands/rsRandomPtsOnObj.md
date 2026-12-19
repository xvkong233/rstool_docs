# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRandomPtsOnObj: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/288f086f-d8f9-5542-a17e-225040498085.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/288f086f-d8f9-5542-a17e-225040498085.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRandomPtsOnObj · Generate Random Points on Objects

> [rsMenu](./rsMenu) → **Transform** → Generate Random Points on Objects

[← Back to command index](/en/commands/)

**Function**: Scatter point objects on curves or surfaces for planting, object placement or sampling.

**Run**: Enter `rsRandomPtsOnObj` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsRandomPtsOnObj/example.svg'
</script>

## Worked example

Compare random and even-random sampling. Neither guarantees exact spacing.

<ClientShot command :image-src="viewportImage" file="rsRandomPtsOnObj-en.png" alt="rsRandomPtsOnObj · Generate Random Points on Objects" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select curves, surfaces, polysurfaces, meshes or SubDs.
2. Choose the distribution during selection, then enter a point count.
3. Review density and reduce the count for a quicker run.

## Example output

![Rhino Perspective viewport: A string of small circle points randomly distributed on the surface of a mushroom/flying saucer-shaped object (rsRandomPtsOnObj effect example)](../../assets/rsRandomPtsOnObj/image1.png)
*Figure 1: Example of rsRandomPtsOnObj effect. In the Rhino Perspective viewport (Perspective label in the upper left corner, red and green coordinate axes in the lower left/lower right corner) is a mushroom/flying saucer-shaped object: the upper part is a large rounded square plate (umbrella cover/yurt roof) with a meridian/longitude and latitude grid, a circular cavity is opened in the center, and the lower half is a cylindrical base support. A large number of small circle points are randomly distributed on the object surface (surface) (each point = a sampling point on the object surface), and the density of the points is controlled by the command parameters (number/minimum spacing, etc.). The positions of the points strictly fall on the input object surface, but the distribution is random and will not be evenly spaced like equidistant points.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Distribution | Distribution | Option | Even random | Random / Even random | Controls clustering. |
| Count | Count | Number | 100 | ≥ 1 | Number of samples. |

**Output**: Creates points on the selected geometry.

**Notes**: Even-random sampling compares distances. Reduce the count or switch to random for large sets.
