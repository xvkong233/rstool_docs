# <span class="rstool-command-icon rstool-command-icon--heading" title="rs2Connect: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/8de6e92c-60b5-5dfb-9132-ea379ebb26b4.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rs2Connect · Connect to RSTool Desktop

> [rsMenu](./rsMenu) → **2.0 & Toolbars** → Connect to RSTool Desktop

[← Back to command index](/en/commands/)

**Function**: Request a new client connection and check authorization when a tool reports a disconnected client.

**Run**: Enter `rs2Connect` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rs2Connect/example.svg'
</script>

## Worked example

Sign in to the client before returning to this Rhino window.

<ClientShot command :image-src="viewportImage" file="rs2Connect-en.png" alt="rs2Connect · Connect to RSTool Desktop" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Keep the client open and check your account and device authorization.
2. Run rs2Connect and wait for the response in command history.
3. Once authorized, repeat the original command. If still disconnected, check [rs2Status](./rs2Status).

**Output**: Request a connection to the local RSTool client and check the current authorization.

**Notes**: For troubleshooting, see [Install and Connect](./installation/).
