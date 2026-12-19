# <span class="rstool-command-icon rstool-command-icon--heading" title="rsToolEN: right-click the rsToolCN button" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/a51b1912-de56-59f8-987c-27735d704889.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/a51b1912-de56-59f8-987c-27735d704889.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsToolEN · Switch to English Toolbar

> [rsMenu](./rsMenu) → **2.0 & Toolbars** → Switch to English Toolbar

[← Back to command index](/en/commands/)

> Right-click the [rsToolCN](./rsToolCN) toolbar button to run this command. The two commands share the visible button icon.

**Function**: Switch to the English toolbar and keep Rhino’s interface language.

**Run**: Enter `rsToolEN` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsToolEN/example.svg'
</script>

## Worked example

Right-click the language button or enter rsToolEN. The orange dot indicates the mouse button.

<ClientShot command :image-src="viewportImage" file="rsToolEN-en.png" alt="rsToolEN · Switch to English Toolbar" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Enter rsToolEN in Rhino or use the right mouse button on the language icon.
2. Use the displayed English toolbars. A later `rsToolStart` uses this saved language preference.

**Output**: Show the RSTool 2.0 English toolbars and remember the language preference locally.

**Notes**: This changes the toolbar language. Rhino interface language is controlled separately. Use `rsToolCN` for Chinese toolbars.
