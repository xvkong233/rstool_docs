# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectByPrintWidth: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/29ae1332-901e-55ee-8f8f-cf49ca312b2b.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/29ae1332-901e-55ee-8f8f-cf49ca312b2b.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectByPrintWidth · Select By Print Width

> [rsMenu](./rsMenu) → **Selection** → Select By Print Width

[← Back to command index](/en/commands/)

**Function**: Find all objects that print at a given width, such as 0.25 mm. Objects set to By Layer use their layer’s print width.

**Run**: Enter `rsSelectByPrintWidth` in the Rhino command line (opens a settings window).

## Panel guide

The list groups effective print widths. Check counts in parentheses before choosing a row.

<ClientShot command file="rsSelectByPrintWidth-en.png" alt="rsSelectByPrintWidth · Select By Print Width" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run the command to list widths used by selectable objects.
2. Pick a width such as 0.25 mm and click Select.

## Example output

![Widths are exaggerated for clarity. Choosing the middle weight selects lines two and five.](../../assets/rsSelectByPrintWidth/example.svg)
*Widths are exaggerated for clarity. Choosing the middle weight selects lines two and five.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Matching objects replace the current selection.

**Notes**: Check print properties. Lines with identical screen weights can belong to different print groups.
