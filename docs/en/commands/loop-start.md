# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Loop Start: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LoopStart_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Loop Start

> Module: Grasshopper Components / Loop

[← Grasshopper component index](./grasshopper)

**Function**: Feed the previous result back into a Grasshopper loop until it reaches the requested iteration count, stops early, or times out.

**Usage**:

1. Find the component under RSTool → Loop in Grasshopper.
2. Connect the initial geometry or data to Data 0 and set Iterations and Max Time.
3. Wire Loop Link directly to Loop End. Send the Data 0 output through the loop body and wire its result to Data 0 on Loop End.
4. Set Run to True to start. To watch results update as the loop runs, turn on Output Each Iteration and set the interval with Step Delay.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Run | R | Boolean | False |  | Run the loop. Disabled by default to avoid accidental repeated side effects. |
| Iterations | N | Integer | 10 | 0–100000 | Number of loop-body executions, from 0 to 100000. |
| Max Time | T | Integer | 10000 | 1–600000 ms | Maximum runtime in milliseconds. Default is 10000. |
| Record History | H | Boolean | False |  | Record initial data and every iteration result; large data may use substantial memory. |
| Output Each Iteration | Each | Boolean | False |  | Update outputs after every iteration; when disabled, use fast mode and output after completion. |
| Step Delay | Delay | Integer | 50 | 1–10000 ms | Delay between sequential outputs in milliseconds, from 1 to 10000; ignored in fast mode. |
| Data 0 | D0 | Generic data tree | Optional |  | Loop feedback data stream 0. |

For multiple streams, zoom in and use the plus sign by the Loop Start ports to add Data 1, Data 2, and more. The directly connected [Loop End](./loop-end) synchronizes its ports. Use [Loop History](./loop-history) to inspect recorded data.

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Loop Link | L | Loop link | Connects Loop Start and Loop End. |
| Iteration | I | Integer | Current zero-based loop iteration; -1 when not running. |
| Data 0 | D0 | Generic data tree | Loop feedback data stream 0. |
