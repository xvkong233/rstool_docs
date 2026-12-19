# <span class="rstool-command-icon rstool-command-icon--heading" title="rsToolStart: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c3aa972d-0617-5f68-bcc9-850b008038f6.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c3aa972d-0617-5f68-bcc9-850b008038f6.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsToolStart · Show RSTool Toolbar

> [rsMenu](./rsMenu) → **Assist** → Show RSTool Toolbar

[← Back to command index](/en/commands/)

**Function**: Restore the RSTool toolbar group if the plug-in is loaded but the toolbar is missing.

**Run**: Enter `rsToolStart` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsToolStart/example.svg'
</script>

## Worked example

Look for the RSTool group in docked or floating toolbars.

<ClientShot command :image-src="viewportImage" file="rsToolStart-en.png" alt="rsToolStart · Show RSTool Toolbar" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run `rsToolStart`.
2. The appropriate RSTool toolbar group reopens if it was closed or hidden.
3. Use `rsToolCN` for Chinese or `rsToolEN` for English when you want to choose a language explicitly.

**Output**: Restore the RSTool 2.0 toolbars using the saved language, or the Rhino interface language on first use.

**Notes**: This restores the toolbars inside Rhino. Version 2.0 uses the resources shipped with the loaded plugin rather than searching an old package directory. Opening the toolbars does not require sign-in; individual tools still require their own account permissions.
