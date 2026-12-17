# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="RhinoRandomSelect: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/RhinoRandomUnselect_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> RhinoRandomSelect

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Use a seed to randomly keep or deselect a percentage of the objects currently selected in Rhino.

**Usage**:

1. Find the component under RSTool → Util in Grasshopper.
2. Select the candidate objects in Rhino. Set Percent and Seed, then choose whether the percentage applies to deselection or, with Keep enabled, retention.
3. Review Kept and Removed, then switch On from False to True to apply the result.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| On | On | Boolean | False |  | Preselect Rhino objects, then switch from off to on to run once. |
| Percent | Percent | Number | 50 | 0–100% | Deselect 0–100%. Enable Keep to retain this percentage. |
| Seed | Seed | Integer | 1 |  | Use the same selection and seed to repeat the result. |
| Keep | Keep | Boolean | False |  | Use the percentage to keep objects selected |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Kept | Kept | Integer | Number of objects still selected |
| Removed | Removed | Integer | Number of objects deselected |
