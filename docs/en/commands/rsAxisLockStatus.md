# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAxisLockStatus: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/e185ad8c-ba67-5a08-9e93-d12ce71862b8.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/e185ad8c-ba67-5a08-9e93-d12ce71862b8.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAxisLockStatus · Axis Lock Status

> [rsMenu](./rsMenu) → **2.0 & Toolbars** → Axis Lock Status

[← Back to command index](/en/commands/)

**Function**: Check the active coordinate basis and lock state if the arrow keys do not constrain a line.

**Run**: Enter `rsAxisLockStatus` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAxisLockStatus/example.svg'
</script>

## Worked example

Try an arrow key during point picking and inspect the result in command history.

<ClientShot command :image-src="viewportImage" file="rsAxisLockStatus-en.png" alt="rsAxisLockStatus · Axis Lock Status" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run and inspect the enabled state, world basis, and recent point-picking diagnostics in the Rhino command line.
2. If disabled, run rsAxisLock. If no point picker with a base point is active, enter a suitable picking step and retry.

**Output**: Print axis-lock diagnostics to help explain why an arrow key is not constraining a point.

**Notes**: This is a read-only diagnostic: it does not change geometry or toggle axis locking, and has no settings dialog.
