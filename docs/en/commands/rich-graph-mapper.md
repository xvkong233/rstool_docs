# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Rich Graph Mapper: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/RichGraphMapper.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Rich Graph Mapper

> Module: Grasshopper Components / Util

[← Grasshopper component index](./grasshopper)

**Function**: Provides editable enhanced numerical mapping curves.

**Usage**:

1. Find the component under RSTool → Util in Grasshopper.
2. Connect Values and Source. Choose a curve under Graph types in the context menu and adjust its control points. Enable Remap to scale the mapped values to Target.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Values | V | Number list |  |  | Input values |
| Source | S | Domain | [0, 1] |  | Source domain |
| Target | T | Domain | [0, 1] |  | Target domain |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Values | V | Number list | Output values |
