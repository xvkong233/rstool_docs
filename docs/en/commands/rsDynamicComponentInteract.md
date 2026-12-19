# <span class="rstool-command-icon rstool-command-icon--heading" title="rsDynamicComponentInteract: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/44ba278e-5a47-5c5f-95b4-40057158a1c3.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/44ba278e-5a47-5c5f-95b4-40057158a1c3.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsDynamicComponentInteract · Interact With Dynamic Component

> [rsMenu](./rsMenu) → **Dynamic Components** → Interact With Dynamic Component

[← Back to command index](/en/commands/)

**Function**: Run an action defined in a template, such as opening several doors of the same type together.

**Run**: Enter `rsDynamicComponentInteract` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsDynamicComponentInteract/example.svg'
</script>

## Worked example

The double-door teaching example uses a toggle action. Dashed arcs show the swing.

<ClientShot command :image-src="viewportImage" file="rsDynamicComponentInteract-en.png" alt="rsDynamicComponentInteract · Interact With Dynamic Component" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Pick one or more instances from one template.
2. A single action runs directly. With multiple actions, use the command line to pick one.
3. Check that the handles follow the leaves and review the instance count.

**Output**: Updates the action state and geometry of the selected instances.

**Notes**: If no actions exist, add and save one in the [component editor](./rsDynamicComponent).
