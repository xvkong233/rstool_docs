# <span class="rstool-command-icon rstool-command-icon--heading" title="rsNurbsFacadeExplode: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/c9842c80-5d44-5824-86da-1b9f8cd5cbde.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/c9842c80-5d44-5824-86da-1b9f8cd5cbde.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsNurbsFacadeExplode · Explode Parametric Facade

> [rsMenu](./rsMenu) → **Facade** → Explode Parametric Facade

[← Back to command index](/en/commands/)

**Function**: Convert one parametric facade into individually editable units for a modeling handoff.

**Run**: Enter `rsNurbsFacadeExplode` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsNurbsFacadeExplode/example.svg'
</script>

## Worked example

The left side selects as a single facade. On the right each complete unit is independently selectable.

<ClientShot command :image-src="viewportImage" file="rsNurbsFacadeExplode-en.png" alt="rsNurbsFacadeExplode · Explode Parametric Facade" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Apply pending edits first. Use Bake in Properties instead if you want to keep the source.
2. Select one rsNurbsFacade object before running the command or pick it when prompted.
3. Pick an individual unit to check the output.

**Output**: Creates ordinary Brep, mesh or SubD units and removes the original facade.

**Notes**: Use Rhino Undo to restore parametric editing immediately after exploding. Only applied geometry is included.
