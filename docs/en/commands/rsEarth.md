# <span class="rstool-command-icon rstool-command-icon--heading" title="rsEarth: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f4eab1f0-073b-5baf-9472-90c7e8549097.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f4eab1f0-073b-5baf-9472-90c7e8549097.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsEarth · Download Terrain

> [rsMenu](./rsMenu) → **Site & Terrain** → Download Terrain

[← Back to command index](/en/commands/)

::: info Version 2.0

Version 2.0 hosts this panel in the RSTool client. Keep the client running and signed in.

[View the 2.0 command changes](/en/commands/v2)

:::

For project coordinates and additional data layers, see [Terrain Download](/en/client/terrain-download).

<span id="map-and-selection"></span>

<span id="quality-and-project-origin"></span>

<span id="token-buildings-and-logs"></span>

**Function**: Draw a rectangle on a map to bring terrain and satellite imagery into the current Rhino model, with optional surrounding buildings.

**Run**: Enter `rsEarth` in the Rhino command line (opens a settings window).

## Panel guide

Run the command in Rhino and switch to Terrain Download in the RSTool client. Locate the site on the left and set the extent and quality on the right. In the screenshot the plug-in is connected but a model still needs to be opened.

<ClientShot file="terrain-map.png" alt="rsEarth · Download Terrain" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Open the Rhino model and confirm the target document in the upper right of the client. Sign up at [Mapbox](https://www.mapbox.com/) and paste a public access token starting with pk. into Mapbox Token.
2. Search for the site, click Draw extent and mark the area on the map. Try a small area at low quality first.
3. Enable 3D buildings (OSM) if needed and start generation. Check the position and extent in Rhino.
4. To add an adjacent tile, use an arrow around the selection to move one rectangle over. Generate again with the same project origin.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Quality | Quality | Option | Low | Low, medium, high | Start low for large areas and increase quality for the site itself. |
| Initial tile budget | Initial tile budget | Option | 20 | 20 / 60 / 100 | A larger budget generally allows more data to be downloaded. |
| 3D buildings | 3D buildings | Option | Off | OSM | Building, road, water and green space coverage depends on local data. |

**Output**: Adds terrain, imagery and optional context to the selected Rhino document.

**Notes**: If Start is disabled, check the target document, Mapbox token and selection. Keep the token masked in screenshots.
