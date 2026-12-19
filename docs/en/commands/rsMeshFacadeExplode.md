# <span class="rstool-command-icon rstool-command-icon--heading rstool-command-icon--missing" title="No icon in the current toolbar" aria-hidden="true"></span> rsMeshFacadeExplode · Explode a Mesh Facade

> Run from the Rhino command line.

[← Back to command index](/en/commands/)

> The current toolbar has no icon for this command. The dash is a placeholder, not a toolbar icon; run the command by name.

**Function**: Replace a parametric facade with ordinary mesh or SubD units. This removes the source facade.

**Run**: Enter `rsMeshFacadeExplode` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsMeshFacadeExplode/example.svg'
</script>

## Worked example

To keep both the parametric facade and ordinary geometry, use Bake in [rsMeshFacade](./rsMeshFacade) Properties.

<ClientShot command :image-src="viewportImage" file="rsMeshFacadeExplode-en.png" alt="rsMeshFacadeExplode · Explode a Mesh Facade" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Select one existing rsMeshFacade and run the command, or follow the command-line prompt to pick one facade.
2. Outputs complete Mesh/SubD units and removes the parametric source.
3. Use one Undo to restore the parametric object.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Source | Source | object | Existing parametric object | rsMeshFacade | Reads the applied, saved design rather than uncommitted preview changes. |
| Source handling | Source handling | action | Remove parametric source | Single-step Undo / Redo | Outputs complete ordinary members and removes the parametric source. Parameter editing is no longer available on converted geometry. |

**Output**: Complete ordinary Mesh/SubD units in their original types; the source facade is removed.

**Notes**: Both distance- and color-driven rsMeshFacade objects use this command. Explode preserves complete units and does not apply the Bake merge/group options. Use Bake to keep the parametric source. Use this command or Explode in Properties instead of Rhino Explode.
