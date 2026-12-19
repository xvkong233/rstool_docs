# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPasteExcel: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/371553e1-9ac8-5407-9bd7-25650011cfda.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/371553e1-9ac8-5407-9bd7-25650011cfda.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPasteExcel · Paste Excel into Rhino

> [rsMenu](./rsMenu) → **Assist** → Paste Excel into Rhino

[← Back to command index](/en/commands/)

**Function**: Convert a copied Excel range into editable outlines and text in Rhino, including merged cells.

**Run**: Enter `rsPasteExcel` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsPasteExcel/example.svg'
</script>

## Worked example

The table extends down and right from the upper left. Test a few rows at the drawing scale.

<ClientShot command :image-src="viewportImage" file="rsPasteExcel-en.png" alt="rsPasteExcel · Paste Excel into Rhino" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Copy a range directly in Excel to preserve table formatting.
2. Run in Rhino and adjust row, column and text sizes before placing.
3. Pick the upper left corner. Check borders and label sizes.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| row height | RowHeight | double | 5.0 | 0.1~1000 | table row height |
| column width | ColumnWidth | double | 20.0 | 0.1~1000 | table column width |
| text height | TextHeight | double | 2.5 | 0.1~500 | cell text height |

**Output**: Generate a Rhino table composed of rectangular border curves and text from the Excel HTML table on the clipboard (automatically handles merged cells)

**Notes**: If the clipboard contains plain text only, copy the cells again from Excel.
