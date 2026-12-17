# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="EventOperation: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/EventOperation_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> EventOperation

> Module: Grasshopper Components / Animation

[← Grasshopper component index](./grasshopper)

**Function**: Switch events at their start times using explicit time domains or the Graph Mapper domains from an existing definition.

**Usage**:

1. Find the component under RSTool → Animation in Grasshopper.
2. Connect the event values to events, provide one corresponding Intervals domain per value, and wire time. The component orders events by their start times and switches at the next start.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| events | events | Number list |  |  | Pair event values with intervals or connect each remapped Graph Mapper output. |
| time | time | Number |  |  | Time value |
| Intervals | Intervals | Domain list | Optional |  | One domain per event. Switching uses the start of each domain. |

When Intervals is empty, connect each event separately from a Remap Numbers component driven by a Graph Mapper. Each event starts at the beginning of its mapper’s input domain.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| OutValue | OutValue | Number | Output value |
