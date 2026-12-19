# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTerrainRoad: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c794c05e-9ac3-500c-8967-0ab98d0f4612.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c794c05e-9ac3-500c-8967-0ab98d0f4612.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTerrainRoad · Terrain Road

> [rsMenu](./rsMenu) → **Site & Terrain** → Terrain Road

[← Back to command index](/en/commands/)

**Function**: Build roads and side slopes along routes on uneven terrain. Follow the surface first to find steep stretches, then try grade fitting to see where earthwork is needed.

**Run**: Enter `rsTerrainRoad` in the Rhino command line (opens a settings window).

## Panel guide

Switch between the two elevation modes and the curve settings below. **Follow terrain** flags steep sections. Use **Grade fitting** to change the vertical profile. The grading example uses 2 m spacing instead of the default 5 m.

<ClientShot command file="rsTerrainRoad-en.png" alt="rsTerrainRoad · Terrain Road" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one editable terrain mesh, then one or more open routes. Each XY location should have a single ground elevation. Treat overlapping bridge levels separately.
2. Set the full road width and shoulder width per side. Override individual widths as needed. Preview in Follow terrain mode to check junctions and steep sections.
3. For gentler grades, switch to grade fitting and check endpoint locks and the grade limit. If slopes fail to meet the ground, check their ratios, search distance and terrain boundary.
4. Review widening, banking, markings and guardrails, then create the roads. The fast preview omits final seams. Zoom in on the shoulders and slope toes after generation.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Road width / shoulder per side | Road width / shoulder per side | Number | 7 / 0.75 m | Metres | Enter the total road width and the width of one shoulder. |
| Sample spacing / junction radius | Sample spacing / junction radius | Number | 5 / 4 m | Metres | Use tighter sampling on sharp bends and uneven ground. |
| Elevation mode | Elevation mode | Option | Follow terrain | Follow terrain or grade fitting | Follow samples ground levels on the centreline. Grade fitting adjusts grades with endpoints locked by default. |
| Grade limit / crossfall | Grade limit / crossfall | Number | 12% / 2% | Percent | Grade follows the road. Crossfall measures the slope across it. |
| Cut / fill slope | Cut / fill slope | Option | 1:1 / 1:1.5 | Maximum search distance 80 m | Gentler slopes generally need more room beside the road. |
| Widening / banking | Widening / banking | Option | Both off | 0.5 m / 6% | The default transition is 20 m. Banking requires grade fitting. |
| Road features | Road features | Option | Markings on, guardrails off | Independent switches | Check the pavement before adding features. |

**Output**: Creates the road and graded terrain meshes. The original terrain is hidden and retained. Use Rhino Undo to revert.

**Notes**: Enter lengths in metres. To estimate earthwork, show the original terrain and run [rsTerrainBalance](./rsTerrainBalance), picking the original first and the graded mesh second.
