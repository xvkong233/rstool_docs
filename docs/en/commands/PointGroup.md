# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="PointGroup: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/PointsGroup_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> PointGroup

> Module: Grasshopper Components / Points

[← Grasshopper component index](./grasshopper)

**Function**: Divide points into groups based on the distance between them.

**Usage**:

1. Find the component under RSTool → Points in Grasshopper.
2. Connect the list to point and adjust distance to group nearby points. Use the index tree to match grouped points to their original list entries.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| point | pt | Point list |  |  | Input points |
| distance | d | Number | 10 |  | Search radius |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| point | pt | Point tree | Grouped points |
| index | i | Integer tree | Original indices |
