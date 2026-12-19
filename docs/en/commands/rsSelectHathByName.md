# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSelectHathByName: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/00dff0ce-63b4-5b9f-b950-1b5256bd019e.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/00dff0ce-63b4-5b9f-b950-1b5256bd019e.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSelectHathByName · Select Hatch By Name

> [rsMenu](./rsMenu) → **Selection** → Select Hatch By Name

[← Back to command index](/en/commands/)

**Function**: Find all hatches using a particular pattern, such as brick or concrete, for batch edits.

**Run**: Enter `rsSelectHathByName` in the Rhino command line (opens a settings window).

## Panel guide

The list uses hatch pattern names. Brick, Concrete and Glass are patterns in this example document.

<ClientShot command file="rsSelectHathByName-en.png" alt="rsSelectHathByName · Select Hatch By Name" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run the command, find the pattern name and check its count.
2. Pick a row, click Select and edit the hatches together in Properties.

## Example output

![The top and bottom hatches use the same pattern. The middle hatch uses a different one.](../../assets/rsSelectHathByName/example.svg)
*The top and bottom hatches use the same pattern. The middle hatch uses a different one.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Output**: Selectable hatches with the same pattern name replace the selection.

**Notes**: Pattern names match exactly, including case. Object and layer names are ignored.
