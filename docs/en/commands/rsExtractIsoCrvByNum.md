# <span class="rstool-command-icon rstool-command-icon--heading" title="rsExtractIsoCrvByNum: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/4e95e04c-184d-5c51-862f-e43adc691f21.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/4e95e04c-184d-5c51-862f-e43adc691f21.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsExtractIsoCrvByNum · Extract Iso Curves

> [rsMenu](./rsMenu) → **Curve** → Extract Iso Curves

[← Back to command index](/en/commands/)

**Function**: Extract lines along the U and V directions of surfaces. Set the number of bays per surface or suggest a bay width and let the tool estimate the count.

**Run**: Enter `rsExtractIsoCrvByNum` in the Rhino command line (opens a settings window).

## Panel guide

Use divisions for three intervals on every surface. Choose distance to aim for similar widths on surfaces of different sizes. Switch views to compare the controls.

<ClientShot command file="rsExtractIsoCrvByNum-en.png" alt="rsExtractIsoCrvByNum · Extract Iso Curves" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Click Pick Surfaces, select one or more surfaces and press Enter.
2. Choose a mode and enter U and V counts or distances. Set either value to zero to omit that direction.
3. Inspect the yellow preview. Use Swap U/V if the layout runs the wrong way, then click OK.

## Example output

![Yellow isocurve preview on the surface. See the current controls above.](../../assets/rsExtractIsoCrvByNum/image1.png)
*Yellow isocurve preview on the surface. See the current controls above.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| U / V divisions | U / V divisions | Number | 3 / 3 | 0–1000 | Three intervals give four sample positions including the boundaries. |
| U / V distances | U / V distances | Number | 1 / 1 | Non-negative, model units | The estimated surface length divided by spacing is rounded to a division count. |
| Swap U/V | Swap U/V | Option | Off | On or off | Exchanges the two settings without altering the surface. |

**Output**: Keeps the surfaces and adds isocurves inside the trimmed faces.

**Notes**: Distance estimates the count. The grid follows surface parameters, so widths can vary around bends. A cutout can also split one line into several pieces.
