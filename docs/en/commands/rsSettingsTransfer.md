# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSettingsTransfer: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/3d883cfd-2acd-54f7-af22-d5d514a777f5.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/3d883cfd-2acd-54f7-af22-d5d514a777f5.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSettingsTransfer · Settings Transfer

> [rsMenu](./rsMenu) → **Assist** → Settings Transfer

[← Back to command index](/en/commands/)

**Function**: Transfer settings including toolbars between computers running the same Rhino major version. Import replaces the corresponding destination settings.

**Run**: Enter `rsSettingsTransfer` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsSettingsTransfer/example.svg'
</script>

## Worked example

Rhino 8 example. Export on the old computer and import on the new one. Install plug-ins and copy libraries separately.

<ClientShot command :image-src="viewportImage" file="rsSettingsTransfer-en.png" alt="rsSettingsTransfer · Settings Transfer" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. On the source computer, enter rsSettingsTransfer and choose Export.
2. Press Enter to export without credentials, then choose a destination for the .rssettings file.
3. Copy the package to the target computer, which must have the same Rhino major version and the required plugins installed. Run rsSettingsTransfer and choose Import.
4. Select the package, review its source versions, file count, credential status, and external resource count, then confirm. The command first backs up the target computer's settings.
5. Save your models and close every Rhino window, including other running Rhino 8 or 9 instances. The settings are written after they exit and take effect the next time Rhino starts.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Action | Action | command-line option | Selection required | Export / Import | Export on the source computer and import on the target, or use export as a local settings backup. |
| Credentials | Credentials | option | WithoutCredentials | WithoutCredentials / IncludePlaintextCredentials / Back | Enter omits API keys, tokens and proxy credentials. Including them stores plaintext in the package. Keep it private. |
| Package file | PackageFile | file selection | A dated filename is suggested for export | .rssettings | Choose a destination when exporting or an existing package when importing. The confirmation shows the source and a content summary. |

**Output**: Export a Rhino / RSTool settings package (.rssettings), or migrate its settings to a target computer. Import first backs up existing settings, applies after all Rhino instances close, and takes effect on the next start.

**Notes**:

## What can be transferred

- Rhino options, display modes, interface layouts, toolbars, and readable plugin settings.
- Rhino default templates, environment maps, custom templates, and external display textures or toolbar files that can be identified and found in the settings. Paths to packaged resources are adjusted during import.
- Common RSTool configuration and settings data for Profile Director, Modeling Companion actions and workflows, to-dos, and mind maps.

## Moving to another computer

Export on the old computer, copy the package to the new one, and import it there. Rhino major versions must match: a Rhino 8 package can only be imported into Rhino 8, not Rhino 9. Settings transfer does not install plugins or copy entire local model and material libraries. Copy those separately, then check their configured directories. RSTool license files are excluded; authorize the target computer separately.

Import replaces the corresponding target settings included in the package. An automatic backup is created first, with its location shown in the completion message. Save your models before closing every Rhino instance. Confirming import only queues it; the current window does not switch settings immediately.

## API credentials and export messages

Press Enter for a normal export. Choose IncludePlaintextCredentials only to transfer third-party secrets. Keep that package private and check export warnings about missing external files.
