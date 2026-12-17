# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="LockGroupByName: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LockGroupByName_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> LockGroupByName

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Lock or unlock objects in a Grasshopper group by name.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. Enter GroupName. If there are duplicate names in the definition, use GroupIndex to select a match, starting at 1.
3. Set Unlock to False to lock group members, or True to unlock them. Set Active to True to apply.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Active | Active | Boolean |  |  | Enable locking of a named GH group |
| GroupName | GroupName | Text |  |  | Name of the GH group |
| Unlock | Unlock | Boolean |  |  | True unlocks the group members. False locks them. |
| GroupIndex | Index | Integer | 0 |  | 1-based match index. Zero requires a unique group name. |

This component has no output ports.
