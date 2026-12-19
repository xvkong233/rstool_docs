# <span class="rstool-command-icon rstool-command-icon--heading" title="rsRailingConnect: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d9361d6a-f799-5a7f-9e04-bcd9b6218e34.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d9361d6a-f799-5a7f-9e04-bcd9b6218e34.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsRailingConnect · Connect Railings

> [rsMenu](./rsMenu) → **Architecture** → Connect Railings

[← Back to command index](/en/commands/)

**Function**: Join adjacent parametric railings with matching styles and dimensions.

**Run**: Enter `rsRailingConnect` in the Rhino command line (opens a settings window).

## Panel guide

Pick the rail whose identity you want to keep first. Measure the end gap in model units before entering a limit.

<ClientShot command file="rsRailingConnect-en.png" alt="rsRailingConnect · Connect Railings" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select at least two parametric railings. Select the one whose identity you want to keep first.
2. Press Enter to open the panel, check Maximum joint gap, and choose Connect.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Maximum joint gap | Maximum joint gap | Setting | 1000 | Model units | Ends beyond the limit cannot be connected. |

**Output**: One parametric railing with a continuous handrail and one post at each connection.

**Notes**: Style, height, post spacing and component dimensions must match. If an endpoint lies beyond the allowed gap, adjust the placement or set a gap that suits the design.
