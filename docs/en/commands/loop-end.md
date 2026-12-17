# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--gh rstool-command-icon--single" title="Loop End: Grasshopper component icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/gh/LoopEnd_24.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> Loop End

> Module: Grasshopper Components / Loop

[← Grasshopper component index](./grasshopper)

**Function**: Receive each iteration’s result, pass it back to the start, and expose the final data and run status.

**Usage**:

1. Find the component under RSTool → Loop in Grasshopper.
2. Connect Loop Link directly from Loop Start and wire the results for this iteration to the matching Data inputs.
3. To stop on a condition, wire a Boolean from the loop body to Stop. The result of the current iteration is kept.
4. Connect downstream components to the Data outputs. Check Iterations Run and Duration, or connect the Loop History output to the component of the same name to inspect individual iterations.

## Input ports

| Port | Nickname | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Loop Link | L | Loop link |  |  | Connects Loop Start and Loop End. |
| Stop | S | Boolean | False |  | When True, keep the current result and stop after this iteration. |
| Data 0 | D0 | Generic data tree | Optional |  | Current loop result stream 0. |

A successful early stop through Stop can set both Completed and Stopped to True. Iteration data is recorded when Record History is enabled in [Loop Start](./loop-start).

## Output ports

| Name | Nickname | Type | Description |
| --- | --- | --- | --- |
| Completed | C | Boolean | The loop reached its iteration count or Stop condition normally. |
| Stopped | S | Boolean | The loop ended early because of Stop, timeout, or cancellation. |
| Iterations Run | N | Integer | Number of loop-body executions actually completed. |
| Duration | T | Number | Loop runtime in milliseconds. |
| Loop History | H | Loop history | Recorded data for the Loop History component. |
| Data 0 | D0 | Generic data tree | Final loop result stream 0. |
