# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Value Quantization: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/ValueQuantization_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Value Quantization

> Module: Grasshopper Components / Math

[← Grasshopper component index](./grasshopper)

**Function**: Replaces values within the specified range with the nearest value in the custom target list, leaving the values outside the range unchanged.

**Usage**:

1. Find the component under RSTool → Math in Grasshopper.
2. Set the Replacement Range and supply the allowed Target Values. With a range of 0–1 and targets 0, 0.5, and 1, 0.43 becomes 0.5 while 1.2 is kept.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Values | V | Number list |  |  | Values to process. Values outside the replacement range remain unchanged. |
| Replacement Range | R | Domain | [0, 1] |  | Closed interval in which values are replaced. Reversed intervals are supported. |
| Target Values | T | Number list | [0, 0.25, 0.5, 0.75, 1] |  | Candidate replacement values. The nearest candidate is selected; ties use the first value in this list. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Result Values | V | Number list | Processed values. Values outside the range are unchanged. |
| Matched Values | M | Number list | Matched target for values inside the range; unchanged original value otherwise. |
| Target Indices | I | Integer list | Original zero-based target-list index, or -1 for values outside the range. |
| Deviations | D | Number list | Signed difference: result minus original value; zero outside the range. |
| Replaced | X | Boolean list | True when the original value was inside the replacement range. |
