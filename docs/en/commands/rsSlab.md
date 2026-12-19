# <span class="rstool-command-icon rstool-command-icon--heading" title="rsSlab: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/749dba04-a410-5386-a6cc-bf3365c403cf.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/749dba04-a410-5386-a6cc-bf3365c403cf.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsSlab · Parametric Slab

> [rsMenu](./rsMenu) → **Architecture** → Parametric Slab

[← Back to command index](/en/commands/)

**Function**: Create an editable slab extending down from planar outlines. Select inner and outer loops together for a stair opening. Change thickness later in Properties.

**Run**: Enter `rsSlab` in the Rhino command line (command-line interaction).

## Panel guide

After creation, select the slab and change **Thickness** in Rhino **Properties**. Two slabs are selected in the example, with units in metres.

<ClientShot command file="rsSlab-en.png" alt="rsSlab · Parametric Slab" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Run rsSlab. Use the Thickness option to set an initial thickness as needed.
2. Select closed, coplanar outlines. Nested outlines create a slab with openings, and disjoint outlines produce separate slabs.
3. Press Enter to create the slabs. Select a slab and use Slab Parameters in Rhino Properties to edit its thickness or openings.

## Parameters

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Thickness | Thickness | Length | 0.2 m on first use | At least the model tolerance and 1 mm | Set the initial thickness on the command line while selecting curves. |
| Thickness in Properties | Thickness in Properties | Length | Current slab thickness | At least 1 mm and greater than the model tolerance | In Slab Parameters, enter the thickness in model units, then choose Apply. |

**Output**: Creates editable parametric slabs by thickening closed planar outlines down along world −Z, with the top face at the original outline.

**Notes**:

## Change the thickness after creation

1. Select the slab and open Rhino Properties.
2. Open Slab Parameters and find Thickness.
3. Enter the new value and choose Apply. For a model in millimeters, enter `200` for a 200 mm slab.

The top face stays in place. Select multiple slabs to apply one thickness to all of them. For a single slab, Openings also lets you add an opening, replace its outline or delete it.

## Outlines and further editing

Outlines must be closed planar curves. The outer boundary and openings for one slab must be coplanar and correctly nested. Use [rsSlabToGeometry](/en/commands/rsSlabToGeometry) when a split, Boolean or another downstream command requires a standard Brep.
