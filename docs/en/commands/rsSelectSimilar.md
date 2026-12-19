# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectSimilar: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9975cbcd-a5f5-5906-b310-195398687375.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9975cbcd-a5f5-5906-b310-195398687375.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectSimilar · Select Similar Objects

> [rsMenu](./rsMenu) → **Selection** → Select Similar Objects

[← Back to command index](/en/commands/)

**Function**: Pick a sample and find objects matching its layer, dimensions or other properties. Limit the search to one floor to find matching windows there.

**Run**: Enter `rsSelectSimilar` in the Rhino command line (opens a settings window).

## Panel guide

Choose rules on the left, compare sample values in the middle and set tolerances on the right. This example uses a circle.

<ClientShot command file="rsSelectSimilar-en.png" alt="rsSelectSimilar · Select Similar Objects" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick a representative object. For matching circles across layers, pick the area to search.
2. Enable geometry subtype and curve length. Clear unrelated rules such as layer and color. Reduce length tolerance for a closer match.
3. Choose whether to add to the current selection, then click Select Matches.

## Example output

![The orange sample on the left matches the highlighted circles on the right.](../../assets/rsSelectSimilar/example.svg)
*The orange sample on the left matches the highlighted circles on the right.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Selects objects in scope that pass every enabled rule.

**Notes**: Confirming with no rules selects every candidate in scope. Hidden and locked objects are excluded.
