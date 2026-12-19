# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPerforation: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/bf0911ba-7098-5b5c-ab5f-3d085e6556ea.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/bf0911ba-7098-5b5c-ab5f-3d085e6556ea.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPerforation · Perforation

> [rsMenu](./rsMenu) → **Curve** → Perforation

[← Back to command index](/en/commands/)

**Function**: Lay out holes on a flat outline or panel. Set regular spacing or vary hole sizes using image tones, distance to curves or a directional gradient.

**Run**: Enter `rsPerforation` in the Rhino command line (opens a settings window).

## Panel guide

These views show successive sections of one scrollable panel. Set up the grid, scroll to the size field, then review filtering, fading and output.

<ClientShot command file="rsPerforation-en.png" alt="rsPerforation · Perforation" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a closed planar outline, planar surface or a single planar face with Ctrl + Shift. Existing interior holes in the face are excluded.
2. Lay out points by count or spacing. Set the shape, radii, edge clearance and gap. Check the allowed radius shown in the panel.
3. For a picture, select Image grayscale, load the image and fit it to the boundary. Use the radius range to remove tiny holes.
4. Check the preview and reasons for exclusions, enable centre points or hatches as needed, then click Create and close.

## Example output

![rsPerforation settings panel and image-based perforation result](../../assets/rsPerforation/image-perforation-panel.png)
*Example image pattern with an earlier panel. Use the interactive views above for current controls.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

### Boundary and grid: arranging holes

Use counts to set rows and columns, or spacing for physical center distances. Boundary filtering removes holes that do not fit, so counts differ from final hole numbers. Lengths use document units. Defaults below refer to first use; later sessions may restore saved settings.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Distribution | Distribution | option | X/Y counts | X/Y counts / X/Y spacing | Use counts for row and column numbers, or spacing for actual center distances. |
| X / Y count | CountX / CountY | integer | 20 / 20 | Positive integers | Count mode only. Counts refer to the grid before boundary filtering; final hole counts may be lower. |
| X / Y spacing | SpacingX / SpacingY | length | Corresponding boundary bounding-box dimension ÷ 20 | Each > 2 × document tolerance | Spacing mode only, in document units. Smaller spacing makes a denser grid. |
| Layout | Layout | option | Rectangular | Rectangular / Staggered | Staggered layout offsets alternate rows by half the X spacing. |
| Grid angle | GridAngle | angle | 0° | -360–360° | Rotates the full grid from axes determined by the boundary and current construction plane. |

### Pattern and dimensions: shape and clearance

Choose shapes and sizes, then check overlap limits. Polygon size means circumradius. Edge margin is measured from the complete outline, not its center.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Shape | Shape | option | Circle | Circle / Triangle / Square / Hexagon | Selects each hole outline. |
| Shape angle | ShapeAngle | angle | 0° | -360–360° | Rotates individual polygons independently of the grid angle. |
| Min / max radius | MinimumRadius / MaximumRadius | length | 0.10 / 0.35 × the smaller initial spacing | Minimum ≥ 0; maximum > tolerance and ≥ minimum | Circles use radius; polygons use circumradius. Uniform uses the maximum; other modes vary within the range. The initial maximum is at least twice tolerance. |
| Scale radii with grid spacing | AutoScaleRadii | toggle | On | On / Off | Adjusts radii proportionally when grid counts, spacing, or layout change. |
| Edge margin | EdgeMargin | length | 0 | ≥ 0 | Required clearance from the full hole outline to the boundary. Holes that cannot fit are removed. |
| Prevent overlap | PreventOverlap | toggle | On | On / Off | Limits radii by neighboring centers, using polygon circumradii conservatively. Off permits overlaps. |
| Hole gap | HoleGap | length | 0 | ≥ 0 | Clearance between holes when overlap prevention is on. Excessive gaps may leave no valid holes. |

### Size field: varying hole sizes

Uniform suits regular patterns, curve distance varies around lines, grayscale reproduces images, and gradients transition between small and large. A drawn gradient uses minimum at its start and maximum at its end, holding endpoint values outside the line range.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Size control | SizeMode | option | Uniform | Uniform / Curve distance / Image grayscale / Directional gradient | Selects the source of size variation without changing the basic grid of centers. |
| Influence distance | InfluenceDistance | length | 5 × the smaller initial spacing | > document tolerance | Curve distance makes holes larger near curves and smaller farther away, reaching the minimum beyond this distance. Invert reverses it. The initial value is at least twice tolerance. |
| Gradient control | GradientControl | option | Draw line | Draw line / Angle | Draw a line to define direction and extent, or set an angle for directional variation. |
| Gradient angle | GradientAngle | angle | 0° | -360–360° | Angle mode only; relative to the grid X axis. |
| Invert size field | Invert | toggle | Off | On / Off | Reverses curve distance, grayscale, or gradient size relationships. Not used in Uniform mode. |

### Image grayscale: placement and tones

Choose an image, then Fit to boundary or Set image rectangle. Black produces small holes and white large holes by default. Centers outside the image rectangle are omitted. Invert size field reverses the relationship.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Keep image aspect ratio | ImageKeepAspect | toggle | On | On / Off | Preserves proportions during image placement or fitting; Off allows a stretched rectangle. |
| Flip horizontally / vertically | FlipX / FlipY | toggle | Both off | On / Off | Mirrors image sampling and background preview together. |
| Auto levels | ImageAutoLevels | toggle | On | On / Off | Expands tonal range without amplifying noise in nearly constant images. |
| Map tone to area | ImageAreaMapping | toggle | On | On / Off | Maps grayscale to hole area for image reproduction; Off varies radius linearly with grayscale. |
| Contrast / gamma | ImageContrast / ImageGamma | number | 1 / 1 | Each 0.1–4 | Contrast strengthens tonal differences; gamma adjusts midtones in the size mapping. |
| Show image background | ShowImageBackground | toggle | On | On / Off | Shows an image reference to check position, proportions, and direction. It is not geometry output. |
| Background transparency | ImageBackgroundTransparency | percentage | 50% | 0–100% | Affects display only, not grayscale sampling or hole size. |

### Range and fade

Filtering uses the radius. For polygons this is the circumradius.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Radius filter | Radius filter | Option | Off | Remove or fade outside range | Uses the radius after overlap prevention. |
| Keep range | Keep range | Number | From boundary | 0 ≤ minimum ≤ maximum | Retain all holes in range and filter the rest. |
| Fade width | Fade width | Number | From initial spacing | Positive | The farther the radius falls outside the range, the less likely the hole is kept. Holes beyond the transition are removed. |
| Seed | Seed | Number | 1 | 1–999999 | Reshuffle to try a different fade pattern. |

### Preview and output

Showing centers and outputting points are separate options. Filled previews do not create hatches unless solid hatch output is enabled.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Show preview | ShowPreview | toggle | On | On / Off | Shows or hides temporary viewport previews. |
| Show centers | ShowCenters | toggle | Off | On / Off | Displays temporary center points for checking the grid. |
| Filled polygon preview | FilledPreview | toggle | On | On / Off | Switches filled or outline previews. Circles preview as 12-gons but output as exact circles. |
| Output center points | OutputCenters | toggle | Off | On / Off | Adds Rhino points alongside hole outlines. |
| Also fill holes with solid hatches | OutputHatches | toggle | Off | On / Off | Adds independent solid hatches inside holes for graphic presentation, retaining outline curves. |

**Output**: Creates grouped hole outlines on the current layer with optional points and solid hatches. Use the outlines to trim a surface or cut a solid for physical openings.

**Notes**:

### Missing holes

A hole is skipped if it crosses the boundary, lacks clearance or has its centre outside the image frame. Overlap prevention limits radius to half the nearest centre distance after subtracting the gap. Check spacing before increasing radii.

### Align the image

Set the image extent by picking the lower left, lower right and a point above. With aspect ratio locked, the third point determines orientation. Background transparency only affects display.

### Resume later

Hide source surface affects the preview only. Selecting a face temporarily hides its parent object. Save a session draft to resume in the same document with unchanged units during this session. Applied settings are remembered after successful generation.

**Tutorial videos**:

<iframe class="rstool-video" src="https://player.bilibili.com/player.html?isOutside=true&bvid=BV1banN6EEto&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" title="RsTool · rsPerforation Perforation Overview (Bilibili)"></iframe>
*RsTool · rsPerforation Perforation Overview (Bilibili)*

<a href="https://www.bilibili.com/video/BV1banN6EEto/#reply317680401521" target="_blank" rel="noopener noreferrer">Watch the original video and supplementary content</a>
