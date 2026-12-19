# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAxisLockBasis: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/9721000c-ce91-53f9-8d65-bba35be86c5f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/9721000c-ce91-53f9-8d65-bba35be86c5f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAxisLockBasis · Axis Lock Basis

> [rsMenu](./rsMenu) → **Assist** → Axis Lock Basis

[← Back to command index](/en/commands/)

**Function**: Check the basis for arrow constraints. World axes are used without changing the current construction plane.

**Run**: Enter `rsAxisLockBasis` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAxisLockBasis/example.svg'
</script>

## Worked example

Use [rsAxisLock](./rsAxisLock) to enable or disable the constraint.

<ClientShot command :image-src="viewportImage" file="rsAxisLockBasis-en.png" alt="rsAxisLockBasis · Axis Lock Basis" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run and read the world-coordinate confirmation.
2. Use rsAxisLock to enable or disable arrow-key constraints.

**Output**: Confirm world XYZ as the arrow-key axis-lock basis and report it.

**Notes**: The current implementation supports World only, not CPlane or custom axes, and does not modify Rhino’s construction plane. This command does not replace the axis-lock toggle and has no settings dialog.
