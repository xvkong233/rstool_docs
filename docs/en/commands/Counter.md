# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Counter: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/Count_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Counter

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Generate count values during a Grasshopper solve or animation.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. Drive Grasshopper solutions from an upstream animation and set On to True. Num starts at 0 and advances with each solution. Turning On off resets it to −1.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| On | On | Boolean | False |  | Start the counter |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Num | Num | Integer | Current count |
