# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Loop History: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LoopHistory_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Loop History

> Module: Grasshopper Components / Loop

[← Grasshopper component index](./grasshopper)

**Function**: Read the initial data, a stream from a selected iteration, or the full tree from a Loop End history.

**Usage**:

1. Find the component under RSTool → Loop in Grasshopper.
2. Enable Record History on Loop Start and run the loop.
3. Connect the Loop History output of Loop End to the input of the same name. Use Iteration to select a history entry and Stream to pick the stream.
4. Read the selected tree from Data or use All Data to get every recorded iteration and stream.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Loop History | H | Loop history |  |  | Recorded data for the Loop History component. |
| Iteration | I | Integer | -1 | −1 or an available history index | History index: 0 is initial data, 1 is the first result, and -1 is the latest result. |
| Stream | S | Integer | 0 | Zero-based | Zero-based data stream index. |

Iteration 0 reads the initial data, 1 reads the first result, and −1 reads the latest recorded result. Recording stops at 1 million data items and the loop can continue.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Data | D | Generic data tree | Complete data tree for the selected iteration and stream. |
| Available Iterations | I | Integer | Number of available history entries, including initial data at index 0. |
| Available Streams | S | Integer | Number of data streams in each iteration. |
| All Data | A | Generic data tree | Outputs initial data and all iteration results using {history index; stream; original path...}; history index 0 is initial data. |
