# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="GetGraphMapperDomain: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/GetGraphMapperDomain_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> GetGraphMapperDomain

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Read the domain of the Graph Mapper component.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. Wire a standard Graph Mapper or Rich Graph Mapper directly to GraphMapperOutput. Use X0 and X1 to construct its horizontal domain.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| GraphMapperOutput | Output | Number |  |  | Connect a standard Graph Mapper or RSTool Rich Graph Mapper output directly. |

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| X0 | X0 | Number | Graph Mapper domain start |
| X1 | X1 | Number | Graph Mapper domain end |
