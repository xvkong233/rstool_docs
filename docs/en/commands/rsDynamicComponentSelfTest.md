# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsDynamicComponentSelfTest · Dynamic component self-test

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Check the dynamic component runtime in temporary documents while keeping the active model unchanged.

**Run**: Enter `rsDynamicComponentSelfTest` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsDynamicComponentSelfTest/example.svg'
</script>

## Worked example

Results appear in Rhino command history. PASS illustrates a successful check.

<ClientShot command :image-src="viewportImage" file="rsDynamicComponentSelfTest-en.png" alt="rsDynamicComponentSelfTest · Dynamic component self-test" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsDynamicComponentSelfTest and wait for the checks to finish.
2. Check the summary and scroll back to any failed items.

**Output**: Lists individual results and the pass count.

**Notes**: If only one component misbehaves, check its template, formulas and inputs separately.
