# Terrain Download

Select an area on the map, then write a terrain mesh with satellite imagery into Rhino. Open the target Rhino document, connect the client, and choose **Creative Tools → Terrain Download**. You can also run `rsEarth` in Rhino.

## Map and selection

Click a number to find the target document, enter a token, select a site and adjust terrain detail.

<ClientShot file="terrain-map.png" alt="Terrain Download with satellite imagery and location search on the left, and token, selection, quality, and tile settings on the right" caption="Find the site on the left and set the area and quality on the right. Generate is disabled here because no Rhino document or map area is selected yet." />

1. If prompted to open a model, create or open a file in Rhino, then select it at the top right of the client. On first use, register or sign in at [Mapbox](https://www.mapbox.com/). Under **Access tokens**, copy a public token starting with `pk.` and paste it into **Mapbox Token** on the right.
2. Find the location on the street or satellite map. Choose **Draw selection** and draw a rectangle. Review its size, estimated tile and vertex counts, and memory usage.
3. Choose a quality level and initial tile budget. Optionally enable 3D buildings from OpenStreetMap, or choose roads, green areas, or water. Click **Generate** and wait for the download and Rhino output.
4. If the area is too large or you selected the wrong document, click **Cancel task**, make the adjustment, and run it again.

## Quality and project origin

Quality controls the mesh sampling density. High, medium, and low use sample steps of 1, 2, and 4 respectively. The initial tile budget of 20, 60, or 100 helps choose the initial download zoom level. The first successful generation locks the zoom level, sampling, and coordinate origin. Later downloads at the fixed zoom use a separate tile safety limit.

Use the arrows around the selection to move it by one region's width or height. Generate neighboring regions in the same project so they align with the existing mesh. Try a small area first to check detail, document units, and placement.

## Add buildings or layers to existing terrain

Return to the Rhino file containing the terrain and select the area on the map.

- **Roads, green spaces, or water** — Select the OpenStreetMap layers you want and click **Download layers only**.
- **Buildings** — Click **Download buildings only**. Update the Rhino plug-in first if prompted.

<ClientShot file="terrain-download-en.jpg" alt="Terrain Download showing the OpenStreetMap layer switches and separate download buttons" caption="Only Roads is selected here. Click Download layers only to add roads to the existing terrain." />

## Token, buildings, and logs

- **The map or terrain download fails.** Check your connection and the public access token. Keep `sk.` secret tokens out of this field.
- **Buildings or other OpenStreetMap features are missing.** Data availability varies by location. For areas with OpenStreetMap data enabled, the latitude and longitude spans must each be 0.1° or less. Use a smaller selection or choose **Generate terrain only**.
- **The task did not write to Rhino.** Check whether the status shows downloading, mesh generation, or writing to Rhino. Verify the target document and use **Export log** if you need to troubleshoot further.

[Back to client tools](/en/client/) · [rsEarth command](/en/commands/rsEarth)
