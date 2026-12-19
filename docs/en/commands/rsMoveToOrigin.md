# <span class="rstool-command-icon rstool-command-icon--heading" title="rsMoveToOrigin: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/f24663d4-964a-52fc-b423-2c0fd7516e8d.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/f24663d4-964a-52fc-b423-2c0fd7516e8d.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsMoveToOrigin · Move To Origin

> [rsMenu](./rsMenu) → **Transform** → Move To Origin

[← Back to command index](/en/commands/)

**Function**: Move the entire model to the world origin using one reference point. Hidden and locked objects are included regardless of preselection.

**Run**: Enter `rsMoveToOrigin` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMoveToOrigin/example.svg'
</script>

## Worked example

For surveyed coordinates save a separate copy and record the offset for realignment.

<ClientShot command :image-src="viewportImage" file="rsMoveToOrigin-en.png" alt="rsMoveToOrigin · Move To Origin" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Use this for the whole model. For a few objects, use Rhino Move.
2. Pick a reference point. Check XYZ offsets in model units and review hidden, locked and referenced objects.
3. Repick the base point if needed. Confirm and verify alignment with external references.

**Output**: Move a base point to the world origin by translating the entire model, including hidden and locked objects.

**Notes**: A preselection does not limit the scope of this command.
