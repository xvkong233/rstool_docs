# <span class="rstool-command-icon rstool-command-icon--heading" title="rsPBRToCustomMaterial: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/d766a062-a795-593c-8877-a47fadd6fd74.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/d766a062-a795-593c-8877-a47fadd6fd74.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsPBRToCustomMaterial · Convert PBR to Custom Material

> [rsMenu](./rsMenu) → **Material** → Convert PBR to Custom Material

[← Back to command index](/en/commands/)

**Function**: Convert PBR assignments to Rhino custom materials when only base color, texture and transparency are needed.

**Run**: Enter `rsPBRToCustomMaterial` in the Rhino command line (command-line interaction).

<script setup>
import viewportImage from '../../assets/rsPBRToCustomMaterial/example.svg'
</script>

## Worked example

The wood grain represents the retained base bitmap. Reflection becomes zero, so highlights and metal finishes will change.

<ClientShot command :image-src="viewportImage" file="rsPBRToCustomMaterial-en.png" alt="rsPBRToCustomMaterial · Convert PBR to Custom Material" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Test on a representative group. Pick objects using PBR materials and press Enter.
2. Review converted, skipped and failed counts. Inspect textures and transparency in a rendered view.

**Output**: Creates custom materials for matching objects and skips non-PBR assignments.

**Notes**: Only basic appearance properties carry over. Keep the original file if you still need the metallic or roughness controls.
