# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="FilterTextAndNumbers: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/FilterTextAndNumbers_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> FilterTextAndNumbers

> Module: Grasshopper Components / Text

[← Grasshopper component index](./grasshopper)

**Function**: Retain the original text classification and extract numeric strings in the order they appear.

**Usage**:

1. Find the component under RSTool → Text in Grasshopper.
2. Connect text and use Values for the extracted strings. For example, A-12.5 / B=2e3 yields -12.5 and 2e3 in order. Convert the strings to numbers for arithmetic.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Text | Text | Text |  |  | Preserves the original line classification. Values also extracts numeric text. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Text | Text | Text | Returns the full input if it has no standalone number recognized by the legacy rule. |
| Number | Number | Text | Returns the full input if it contains a standalone number recognized by the legacy rule. |
| Values | Values | Text list | Number strings in order, including signs, decimals and scientific notation |
