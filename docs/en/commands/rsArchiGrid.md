# <span class="rstool-command-icon rstool-command-icon--heading" title="rsArchiGrid: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/64d3e883-2e8d-5ccf-b971-50d16d557954.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/64d3e883-2e8d-5ccf-b971-50d16d557954.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsArchiGrid · Smart Grid

> [rsMenu](./rsMenu) → **Architecture** → Smart Grid

[← Back to command index](/en/commands/)

**Function**: Build a labeled architectural grid from bay widths and depths, with optional dimensions. Draw individual straight or curved axes as needed.

**Run**: Enter `rsArchiGrid` in the Rhino command line (opens a settings window).

## Panel guide

The left side previews the bays you add on the right. In a meter model, clear Top Openings and click **6**, **6** and **4.2**. Three bays produce four numbered axes.

<ClientShot command file="rsArchiGrid-en.png" alt="rsArchiGrid · Smart Grid" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Add bays at the top or bottom, then set the depths at the left or right.
2. Check the preview. Remove an incorrect spacing from the list and add the bays you need.
3. Scroll down to check labels, dimension spacing and bubble gap. Enable bay and overall dimensions if needed.
4. Click Generate and pick a base point. Use Draw Line or Draw Arc to add a single axis.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Top / bottom | Top / bottom | Option | Top, three 6 m bays |  | Define numbered axes. Matching positions merge. |
| Left / right | Left / right | Option | Left, three 6 m bays |  | Define lettered axes. |
| Label height / bubble diameter | Label height / bubble diameter | Length | 0.6 m / 0.8 m |  | Enter the diameter in document units. |
| Dimension spacing | Dimension spacing | Length | 1.2 m |  | Offsets the bay dimensions from the grid and the overall dimensions from the bay dimensions. |
| Bubble gap | Bubble gap | Length | 1.2 m |  | Measured to the bubble edge from the outermost dimension line, or the grid edge without dimensions. |
| Manual axis number | ManualAxisLabel | text |  |  | If left blank, press A/B/C… and 1/2/3… for automatic numbering. |
| Automatic dimensioning | AddDimensions | toggle | true |  | Whether to generate branch span and total dimensions next to the grid |

**Output**: Grid lines, bubbles, labels and optional dimensions.

**Notes**: A preset adds a bay immediately. Check the units beside New spacing. A 6 m bay is 6000 in a millimeter model.

To draw walls along the finished grid, set the baseline to Center in [rsWall](./rsWall).
