# <span class="rstool-command-icon rstool-command-icon--heading" title="rs2Status: right-click the rs2Connect button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rs2Status · Connection Status

> [rsMenu](./rsMenu) → **2.0 & Toolbars** → Connection Status

[← Back to command index](/en/commands/)

> Right-click the [rs2Connect](./rs2Connect) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Check the local session when the client stops responding or several Rhino windows are open.

**Run**: Enter `rs2Status` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rs2Status/example.svg'
</script>

## Worked example

Check connection, instance, document ID and log location in command history. The diagram uses sample values.

<ClientShot command :image-src="viewportImage" file="rs2Status-en.png" alt="rs2Status · Connection Status" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Read the result in the Rhino command history.
2. If initialization is pending, wait until Rhino is idle. If disconnected, sign in to the client and run [rs2Connect](./rs2Connect).

**Output**: Inspect the RSTool connection, Rhino instance, active document serial and log location.

**Notes**: For troubleshooting, see [Install and Connect](./installation/).
