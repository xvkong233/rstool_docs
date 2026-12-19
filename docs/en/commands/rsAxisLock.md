# <span class="rstool-command-icon rstool-command-icon--heading" title="rsAxisLock: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c42bee2f-ff92-5aed-8601-f3e9b800cfd2.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c42bee2f-ff92-5aed-8601-f3e9b800cfd2.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsAxisLock · Axis Lock

> [rsMenu](./rsMenu) → **Assist** → Axis Lock

[← Back to command index](/en/commands/)

**Function**: Use the arrow keys after choosing a base point to constrain the next point along world X, Y or Z.

**Run**: Enter `rsAxisLock` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsAxisLock/example.svg'
</script>

## Worked example

Right locks X, Left locks Y, Up locks Z and Down releases.

<ClientShot command :image-src="viewportImage" file="rsAxisLock-en.png" alt="rsAxisLock · Axis Lock" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run and check the reported state. Run again to turn it off.
2. During point picking with a base point, press Right for X, Left for Y, or Up for Z.
3. Press Down to release the active axis constraint and continue picking.

**Output**: Toggle arrow-key constraints along world X, Y, and Z during supported point picking with a base point.

**Notes**: Axes are always world-aligned, regardless of the construction plane. With no saved settings the feature starts disabled; subsequent toggle state is saved. It only handles supported point picking with a base point, not every mouse operation. Use [rsAxisLockStatus](./rsAxisLockStatus) for diagnostics. There is no settings dialog.
