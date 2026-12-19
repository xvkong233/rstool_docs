# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAutoParking: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e2eb2826-28c3-562f-b506-4ab8b1136de8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e2eb2826-28c3-562f-b506-4ab8b1136de8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAutoParking · Auto Parking

> [rsMenu](./rsMenu) → **Site & Terrain** → Auto Parking

[← Back to command index](/en/commands/)

**Function**: Lay out parking bays, aisles and planting within a boundary. Compare capacities, check access from the entrance and see how much room a vehicle needs to turn.

**Run**: Enter `rsAutoParking` in the Rhino command line (opens a settings window).

## Panel guide

Start in Layout, then look for access issues. Switch views above the image to compare schemes, edit a zone or check the swept path of a vehicle.

<ClientShot command file="rsAutoParking-en.png" alt="rsAutoParking · Auto Parking" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a closed site outline and any internal exclusions such as planters or columns. Place entrances on the boundary. Pick two points for the row direction or keep world X.
2. Choose perpendicular, angled or herringbone bays and set dimensions. Grey shows roads, cyan shows vehicle paths, green shows planting and red flags areas to check.
3. Select an issue and try a repair. Adopt it if the result works, or restore the previous preview.
4. Compare capacity, access, issues and planting before adopting a scheme. To revise one part, draw a closed zone and change its direction or lock rows.
5. Choose a vehicle and check the entrance, turns and parking manoeuvre in the swept path view. Return to Layout to generate the result.

## Example output

![Example bay, aisle and planting layout. Use the current panel shown above for controls.](../../assets/rsAutoParking/image1.png)
*Example bay, aisle and planting layout. Use the current panel shown above for controls.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Bay layout | Bay layout | Option | Perpendicular | 90° perpendicular, 45° or 60° angled or herringbone | For angled and herringbone rows, use two-way traffic or one-way traffic in either direction. |
| Bay width × length / aisle width | Bay width × length / aisle width | Number | 2.5 × 5 / 6 m | Model units | Allow enough aisle space before comparing bay counts. |
| Opening / turn radius | Opening / turn radius | Number | 4 / 4 m | Model units | The first sizes the opening, the second controls turns. Corner widening starts on. |
| Planting strip width | Planting strip width | Number | 1 m | Optional | Turn planting off to compare capacity. |
| Swept path vehicle | Swept path vehicle | Option | Select in panel | Compact, standard, long or custom | Vehicle dimensions here are always in metres, even in a millimetre model. |

**Output**: Generates the adopted parking layout. Enable the road and traffic output option before generation to keep those elements in the model too.

**Notes**: After changing the row direction or vehicle, check tight bends and end bays again. The swept path shows the space required by the selected vehicle.
