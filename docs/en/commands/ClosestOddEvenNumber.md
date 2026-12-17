# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="ClosestOddEvenNumber: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ClosestOddEvenNumber_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> ClosestOddEvenNumber

> Module: Grasshopper Components / Math

[← Grasshopper component index](./grasshopper)

**Function**: Find the odd and even numbers that are closest to the target value.

**Usage**:

1. Find the component under RSTool → Math in Grasshopper.
2. Connect a number or slider to x and read Even and Odd together. For example, x=3 gives Even=2 and Odd=3.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| x | x | Number |  |  | Ties: lower even or higher odd |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Even | Even | Integer | Nearest even number |
| Odd | Odd | Integer | Nearest odd number |
