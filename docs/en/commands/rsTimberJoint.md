# <span class="rstool-command-icon rstool-command-icon--heading" title="rsTimberJoint: toolbar icon" aria-hidden="true"><img class="rstool-command-icon__light" src="/command-icons/light/415cc716-465c-5334-8caa-f85a2b9c262f.png" alt="" width="48" height="48" loading="eager" decoding="async"><img class="rstool-command-icon__dark" src="/command-icons/dark/415cc716-465c-5334-8caa-f85a2b9c262f.png" alt="" width="48" height="48" loading="eager" decoding="async"></span> rsTimberJoint · Timber Joints

> [rsMenu](./rsMenu) → **Architecture** → Timber Joints

[← Back to command index](/en/commands/)

**Function**: Model steel parts, fasteners and machined timber copies at posts, beams and braces. Choose from 22 connections in five groups covering bases, beam joints, post-to-beam joints, bracing and hybrid structures.

![Twelve examples of timber connections](../../assets/rsTimberJoint/joint-types.png)
*Twelve examples are shown here. Each of the 22 types has its own diagram and settings below.*

> Screenshots and videos may show a Chinese-language interface. Labels and control positions can vary by Rhino or RSTool version.

**Run**: Enter `rsTimberJoint` in the Rhino command line (opens a settings window).

## Panel guide

For a post base, choose a connection and pick the posts. Use the diagram to identify the parts and the orange Rhino preview to check actual sizes.

<ClientShot command file="rsTimberJoint-en.png" alt="rsTimberJoint · Timber Joints" caption="Select a number for details or click the image to enlarge it." />

## Step by step

1. Choose a family and type in the Timber Joints panel. Check the count beside each selection button after changing types.
2. Select posts, beams or supports as prompted. Press Enter for each set. Cross bracing uses four perimeter members and two intersecting lines. For a timber brace, select the main member and brace separately.
3. Adjust dimensions in millimetres. Automatic base sizing calculates each post separately and displays the first one. A manual edit switches off automatic sizing.
4. Check the orange preview. Focus a dimension field to inspect its annotation. Use Preview to recalculate if needed.
5. Check whether the original objects should be hidden, then generate. Undo restores the batch in one step.

**Output**: Create steel parts, fasteners, and timber copies with the required slots, holes, or cuts. Processed timber inherits source layers and materials. Steel and fasteners are placed on separate sublayers under the joint output layer; each batch is grouped.

**Notes**:

## Dimensions and selection

Use millimetres even in metre-based models. The panel remembers each type’s draft. On first switching to a related type, selections can carry over for matching roles. Reselect changed sources if prompted.

## Preparing the model

Timber inputs can be Breps, surfaces, or Extrusions, including curved beams and open surfaces. Meshes and block instances are unsupported. End joints and bases still require identifiable planar end faces; cross-bracing can use individual side faces. Inputs must be visible, unlocked, and editable. An object cannot act as both a column and a beam.

Joints are located from actual geometric contact, not proximity alone. Incoming beam ends must meet receiving sides, and column tops must meet beam undersides. Resolve missing contacts or ambiguous receiving members using the diagnostic messages. Cross-bracing requires two intersecting, coplanar straight guides with endpoints near the four inside corners.

## Support planes for inclined bases

Level plates lie parallel to world XY through the post base. For an inclined rectangular or round base on a slope, turn off the level option, align the construction plane to the slope and capture it. Later construction plane changes leave that reference in place. Height is measured normal to it up to the hinge axis.

## Source geometry and output

Processing works on copies without deleting or rewriting the original timber. Hide originals is on by default. During preview, only sources with processed copies are temporarily suppressed, and they reappear when the preview ends or the panel closes. Creation hides those sources and retains processed copies. Turn the option off to keep originals visible, potentially overlapping output. Unconnected members and the original cross-bracing frame and guides remain unchanged.

Results are ordinary geometry, not joints that can be reopened for parametric editing. One undo removes the batch and restores hidden originals; redo is supported. Switching documents closes the panel. Remembered session settings do not provide editable node history.

## Scope

This is a connection-modeling tool, not a structural analysis, fabrication drawing, or bill-of-materials tool. BSA, Lock-T, UV-T, and other types are parametric construction representations rather than exact manufacturer replicas. Defaults and assembly clearances do not replace project-specific structural design and fabrication approval.

## Parameters

### Shared panel controls

The category determines available types; input buttons and dimensions depend on the selected type. All joint dimensions below are in millimetres.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Category | Category | option | Column bases | Column bases / Beam joints / Column-to-beam joints / Bracing / Hybrid | Choose a construction category before selecting a joint type. |
| Joint type | JointType | Option | Adjustable base | 22 types in 5 families | Check the restored selection and dimensions after switching. |
| Support plane | SupportPlane | Option | Level | Auto / Capture current construction plane | Available for the two inclinable bases after disabling level plates. |
| Hide originals | HideOriginals | toggle | On | On / Off | Hides only source timber with processed copies; never deletes source geometry. |
| LevelBase | LevelBase | Option | On | On / off | Keep the plate parallel to world XY or clear to follow the end face. |
| AutoBaseSize | AutoBaseSize | Option | On | On / off | Calculate sizes separately for each post. |

### Adjustable-height column base

<img src="../../assets/rsTimberJoint/adjustable.png" alt="Adjustable-height column base" width="300" loading="lazy" />

Select rectangular-section columns, individually or in a batch. A connecting rod joins the upper and lower plates. Fit the upper plate to the column section before adjusting the base height.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Top plate width | AdjustableBase.TopWidth | length (mm) | 220 | 0.001–1000000; also > 2 × document tolerance in mm | Transverse dimension of the upper plate. |
| Top plate length | AdjustableBase.TopLength | length (mm) | 400 | 0.001–1000000; also > 2 × document tolerance in mm | Longitudinal dimension of the upper plate. |
| Base plate width | AdjustableBase.BottomWidth | length (mm) | 250 | 0.001–1000000; also > 2 × document tolerance in mm | Transverse dimension of the base plate. |
| Base plate length | AdjustableBase.BottomLength | length (mm) | 400 | 0.001–1000000; also > 2 × document tolerance in mm | Longitudinal dimension of the base plate. |
| Steel plate thickness | AdjustableBase.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Rod / bolt radius | AdjustableBase.RodRadius | length (mm) | 15 | 0.001–1000000; also > 2 × document tolerance in mm | Radius of the rod, bolt, pin, or headed pin used by this type; enter a radius, not a diameter. |
| Height | AdjustableBase.Height | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |

### Cross knife-plate column base

<img src="../../assets/rsTimberJoint/cross-base.png" alt="Cross knife-plate column base" width="300" loading="lazy" />

Select rectangular-section columns. Crossed knife plates enter the timber above a support plate. Leave sufficient clearance between knife thickness, support height, and knife height.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | CrossBase.Width | length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm | Width of the plate, connector, or hanger identified by this joint type. |
| Base plate length | CrossBase.Length | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Longitudinal dimension of the base plate. |
| Steel plate thickness | CrossBase.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Knife plate thickness | CrossBase.KnifeThickness | length (mm) | 6 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the crossed knife plates; must fit within the available section. |
| Height | CrossBase.Height | length (mm) | 310 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Support plate height | CrossBase.HoldHeight | length (mm) | 50 | 0.001–1000000; also > 2 × document tolerance in mm | Support-plate height, with adequate separation from the base and knife plates. |

### T-shaped knife-plate column base

<img src="../../assets/rsTimberJoint/t-base.png" alt="T-shaped knife-plate column base" width="300" loading="lazy" />

Select rectangular-section columns to create base plates, knife plates, through-bolts, and processed timber copies with matching slots and holes.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | TBase.Width | length (mm) | 220 | 0.001–1000000; also > 2 × document tolerance in mm | Width of the plate, connector, or hanger identified by this joint type. |
| Base plate length | TBase.Length | length (mm) | 400 | 0.001–1000000; also > 2 × document tolerance in mm | Longitudinal dimension of the base plate. |
| Steel plate thickness | TBase.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Height | TBase.Height | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Rod / bolt radius | TBase.RodRadius | length (mm) | 5 | 0.001–1000000; also > 2 × document tolerance in mm | Radius of the rod, bolt, pin, or headed pin used by this type; enter a radius, not a diameter. |

### Reinforced column base

<img src="../../assets/rsTimberJoint/resistant-base.png" alt="Reinforced column base" width="300" loading="lazy" />

Select columns. A tubular support connects the upper and lower plates, while a central rod and top-plate bolts connect the timber. Upper and lower plate dimensions are independently adjustable.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Top plate width | ResistantBase.TopWidth | length (mm) | 220 | 0.001–1000000; also > 2 × document tolerance in mm | Transverse dimension of the upper plate. |
| Top plate length | ResistantBase.TopLength | length (mm) | 400 | 0.001–1000000; also > 2 × document tolerance in mm | Longitudinal dimension of the upper plate. |
| Base plate width | ResistantBase.BottomWidth | length (mm) | 220 | 0.001–1000000; also > 2 × document tolerance in mm | Transverse dimension of the base plate. |
| Base plate length | ResistantBase.BottomLength | length (mm) | 400 | 0.001–1000000; also > 2 × document tolerance in mm | Longitudinal dimension of the base plate. |
| Steel plate thickness | ResistantBase.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Height | ResistantBase.Height | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Rod / bolt radius | ResistantBase.RodRadius | length (mm) | 5 | 0.001–1000000; also > 2 × document tolerance in mm | Radius of the rod, bolt, pin, or headed pin used by this type; enter a radius, not a diameter. |

### Inclinable rectangular column base

<img src="../../assets/rsTimberJoint/inclined-base.png" alt="Inclinable rectangular column base" width="300" loading="lazy" />

Select rectangular-section columns. The cradle follows the actual column inclination. Its clear width and length must accommodate the section. Height is the normal distance from the hinge axis to the support plane, not a distance along the inclined column.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Cradle clear width | InclinableBase.InternalWidth | length (mm) | 220 | 0.001–1000000; also > 2 × document tolerance in mm | Clear internal cradle width; must accommodate the column section. |
| Cradle clear length | InclinableBase.InternalLength | length (mm) | 400 | 0.001–1000000; also > 2 × document tolerance in mm | Clear internal cradle length; must accommodate the column section. |
| Base plate width | InclinableBase.BottomWidth | length (mm) | 220 | 0.001–1000000; also > 2 × document tolerance in mm | Transverse dimension of the base plate. |
| Base plate length | InclinableBase.BottomLength | length (mm) | 400 | 0.001–1000000; also > 2 × document tolerance in mm | Longitudinal dimension of the base plate. |
| Steel plate thickness | InclinableBase.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Height | InclinableBase.Height | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Rod / bolt radius | InclinableBase.RodRadius | length (mm) | 5 | 0.001–1000000; also > 2 × document tolerance in mm | Radius of the rod, bolt, pin, or headed pin used by this type; enter a radius, not a diameter. |

### Inclinable round column base

<img src="../../assets/rsTimberJoint/inclined-round-base.png" alt="Inclinable round column base" width="300" loading="lazy" />

Select columns with circular end faces to create round bases, cylindrical collars, and hinges. A support plane can be specified as for the rectangular inclinable base; height is measured normal to that plane.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Base plate radius | InclinableRoundBase.PlateRadius | length (mm) | 220 | 0.001–1000000; also > 2 × document tolerance in mm | Radius, not diameter, of the round base plate. |
| Steel plate thickness | InclinableRoundBase.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Height | InclinableRoundBase.Height | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Rod / bolt radius | InclinableRoundBase.RodRadius | length (mm) | 5 | 0.001–1000000; also > 2 × document tolerance in mm | Radius of the rod, bolt, pin, or headed pin used by this type; enter a radius, not a diameter. |

### Concealed T-shaped beam joint

<img src="../../assets/rsTimberJoint/beam-t.png" alt="Concealed T-shaped beam joint" width="300" loading="lazy" />

Select at least two connected beams. The joint is located where an incoming beam end meets a receiving beam side, including curved beam ends. Fit the end plate to the incoming section.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | BeamT.Width | length (mm) | 150 | 0.001–1000000; also > 2 × document tolerance in mm | Width of the plate, connector, or hanger identified by this joint type. |
| Height | BeamT.Height | length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Steel plate thickness | BeamT.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Insertion / bearing depth | BeamT.Depth | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Knife insertion depth for the T joint, or bearing depth along the incoming beam for BSA. |

### BSA external-wing beam hanger

<img src="../../assets/rsTimberJoint/beam-bsa.png" alt="BSA external-wing beam hanger" width="300" loading="lazy" />

Select at least two beams for an end-to-side connection. The clear hanger width must accommodate the incoming beam. Bearing depth controls extension along the beam end. Curved beam ends are supported.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | BeamBsa.Width | length (mm) | 150 | 0.001–1000000; also > 2 × document tolerance in mm | Width of the plate, connector, or hanger identified by this joint type. |
| Height | BeamBsa.Height | length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Steel plate thickness | BeamBsa.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Insertion / bearing depth | BeamBsa.Depth | length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm | Knife insertion depth for the T joint, or bearing depth along the incoming beam for BSA. |
| Rod / bolt radius | BeamBsa.RodRadius | length (mm) | 5 | 0.001–1000000; also > 2 × document tolerance in mm | Radius of the rod, bolt, pin, or headed pin used by this type; enter a radius, not a diameter. |

### Lock-T concealed connector

<img src="../../assets/rsTimberJoint/beam-lock-t.png" alt="Lock-T concealed connector" width="300" loading="lazy" />

Select at least two beams to create paired end plates, keyholes, headed pins, and installation recesses on both sides. Assembly clearance reserves space at mating parts; it is not an approved structural fabrication tolerance.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | BeamLockT.Width | length (mm) | 150 | 0.001–1000000; also > 2 × document tolerance in mm | Width of the plate, connector, or hanger identified by this joint type. |
| Height | BeamLockT.Height | length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Steel plate thickness | BeamLockT.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Rod / bolt radius | BeamLockT.RodRadius | length (mm) | 5 | 0.001–1000000; also > 2 × document tolerance in mm | Radius of the rod, bolt, pin, or headed pin used by this type; enter a radius, not a diameter. |
| Assembly clearance | BeamLockT.Clearance | length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Reserved gap at mating connector parts. |

### UV-T dovetail concealed connector

<img src="../../assets/rsTimberJoint/beam-uv-t.png" alt="UV-T dovetail concealed connector" width="300" loading="lazy" />

Select at least two beams to create dovetail rails, mating plates, fixing holes, and installation recesses on both sides. Fit the connector to the beam section before adjusting assembly clearance.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | BeamUvT.Width | length (mm) | 150 | 0.001–1000000; also > 2 × document tolerance in mm | Width of the plate, connector, or hanger identified by this joint type. |
| Height | BeamUvT.Height | length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Steel plate thickness | BeamUvT.Thickness | length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Rod / bolt radius | BeamUvT.RodRadius | length (mm) | 5 | 0.001–1000000; also > 2 × document tolerance in mm | Radius of the rod, bolt, pin, or headed pin used by this type; enter a radius, not a diameter. |
| Assembly clearance | BeamUvT.Clearance | length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Reserved gap at mating connector parts. |

### Radial hub

<img src="../../assets/rsTimberJoint/radial-hub.png" alt="Radial hub" width="300" loading="lazy" />

Pick at least three beams aimed at one ring axis. The ring grows to suit different beam elevations and slopes.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Ring outer radius | RadialHub.HubRadius | Length (mm) | 80 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| Ring wall thickness | RadialHub.HubWall | Length (mm) | 12 | 0.001–1000000; also > 2 × document tolerance in mm | Measured radially. |
| Plate height limit / minimum ring height | RadialHub.Height | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Plate thickness | RadialHub.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Plate embedment | RadialHub.Depth | Length (mm) | 250 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Minimum beam end gap | RadialHub.EndGap | Length (mm) | 30 | 0.001–1000000; also > 2 × document tolerance in mm | Clear space from the cut end to the ring. |
| Bolt radius | RadialHub.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| First bolt from cut end | RadialHub.BoltEdge | Length (mm) | 60 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Bolt spacing | RadialHub.BoltSpacing | Length (mm) | 120 | 0.001–1000000; also > 2 × document tolerance in mm | Centre distance between adjacent rows. |
| Slot and hole allowance | RadialHub.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Steel scarf splice

<img src="../../assets/rsTimberJoint/beam-scarf.png" alt="Steel scarf splice" width="300" loading="lazy" />

Select two coaxial beams whose ends touch or overlap. The command trims copies for a scarf and folded plates.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Plate width | BeamScarf.Width | Length (mm) | 140 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Horizontal lap length | BeamScarf.LapLength | Length (mm) | 120 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Side wing length | BeamScarf.Depth | Length (mm) | 250 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Steel thickness | BeamScarf.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Bolt radius | BeamScarf.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| First bolt end distance | BeamScarf.BoltEdge | Length (mm) | 60 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Fit and hole allowance | BeamScarf.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Concealed T-shaped column-to-beam joint

<img src="../../assets/rsTimberJoint/column-t.png" alt="Concealed T-shaped column-to-beam joint" width="300" loading="lazy" />

Select columns and beams separately, with at least one of each. Connections are located at column-top to beam-underside contacts. Coaxial beams at the same location can share a connector.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Width | ColumnBeamT.Width | length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm | Width of the plate, connector, or hanger identified by this joint type. |
| Base plate length | ColumnBeamT.Length | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Longitudinal dimension of the base plate. |
| Steel plate thickness | ColumnBeamT.Thickness | length (mm) | 20 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Height | ColumnBeamT.Height | length (mm) | 400 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |

### Built-up post cap

<img src="../../assets/rsTimberJoint/column-cap.png" alt="Built-up post cap" width="300" loading="lazy" />

Pick a post and one to four beam ends bearing on the top. Check the seat, side plates and through bolts.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Seat length | ColumnCap.Depth | Length (mm) | 250 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Side plate and skirt height | ColumnCap.Height | Length (mm) | 160 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Steel thickness | ColumnCap.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Bolt radius | ColumnCap.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| First bolt end distance | ColumnCap.BoltEdge | Length (mm) | 60 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Fit and hole allowance | ColumnCap.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Side corbel

<img src="../../assets/rsTimberJoint/column-corbel.png" alt="Side corbel" width="300" loading="lazy" />

Pick a post and beam ends touching its side. Check the stiffener and knife plate inside the beam.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Backplate width | ColumnCorbel.Width | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Plate height | ColumnCorbel.Height | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Seat and plate depth | ColumnCorbel.Depth | Length (mm) | 250 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Stiffener height | ColumnCorbel.BraceHeight | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Steel thickness | ColumnCorbel.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Bolt radius | ColumnCorbel.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| Post embedment | ColumnCorbel.Embed | Length (mm) | 100 | 0.001–1000000; also > 2 × document tolerance in mm | Depth into the support. |
| First bolt end distance | ColumnCorbel.BoltEdge | Length (mm) | 60 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Fit and hole allowance | ColumnCorbel.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Steel collar seat

<img src="../../assets/rsTimberJoint/column-collar.png" alt="Steel collar seat" width="300" loading="lazy" />

Select a lower post, an optional upper post and beam ends beside the post. Align the beam soffit with the post joint.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Collar height per side | ColumnCollar.Height | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Seat and plate depth | ColumnCollar.Depth | Length (mm) | 250 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Steel thickness | ColumnCollar.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Bolt radius | ColumnCollar.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| First bolt end distance | ColumnCollar.BoltEdge | Length (mm) | 60 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Fit and hole allowance | ColumnCollar.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Through support between posts

<img src="../../assets/rsTimberJoint/column-through.png" alt="Through support between posts" width="300" loading="lazy" />

Pick the lower and upper posts separately, then the beams. The steel support spans the beam layer and accepts individual ends or one continuous beam.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Steel support width | ColumnThrough.Width | Length (mm) | 100 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Plate height in beam | ColumnThrough.Height | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Seat and plate depth | ColumnThrough.Depth | Length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Steel thickness | ColumnThrough.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Bolt radius | ColumnThrough.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| First bolt end distance | ColumnThrough.BoltEdge | Length (mm) | 60 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Post embedment | ColumnThrough.Embed | Length (mm) | 100 | 0.001–1000000; also > 2 × document tolerance in mm | Depth into the support. |
| Fit and hole allowance | ColumnThrough.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Cross-cable bracing joint

<img src="../../assets/rsTimberJoint/brace.png" alt="Cross-cable bracing joint" width="300" loading="lazy" />

Select exactly four surrounding members and two intersecting, coplanar straight guide lines. Place their endpoints near the four actual inside corners. The command creates corner plates, clips, pins, and offset diagonal rods; it does not process the frame or guides.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Height | CrossBrace.Height | length (mm) | 200 | 0.001–1000000; also > 2 × document tolerance in mm | Height of the base, knife plate, end plate, or connector identified by this type. Inclinable bases use hinge-axis distance normal to the support plane. |
| Width | CrossBrace.Width | length (mm) | 100 | 0.001–1000000; also > 2 × document tolerance in mm | Width of the plate, connector, or hanger identified by this joint type. |
| Steel plate thickness | CrossBrace.Thickness | length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the base or connection plate for this type. |
| Rod / cable radius | CrossBrace.SteelPipeRadius | length (mm) | 15 | 0.001–1000000; also > 2 × document tolerance in mm | Radius, not diameter, of the two diagonal rods or cables. |
| Clip hole spacing | CrossBrace.ClipLength | length (mm) | 75 | 0.001–1000000; also > 2 × document tolerance in mm | Distance between the clip connection holes. |
| Clip large-end radius | CrossBrace.ClipRadius1 | length (mm) | 35 | 0.001–1000000; also > 2 × document tolerance in mm | Outline radius at the larger end of the clip. |
| Clip small-end radius | CrossBrace.ClipRadius2 | length (mm) | 25 | 0.001–1000000; also > 2 × document tolerance in mm | Outline radius at the smaller end of the clip. |
| Clip thickness | CrossBrace.ClipThickness | length (mm) | 5 | 0.001–1000000; also > 2 × document tolerance in mm | Thickness of the clip plate. |

### Knife plate for a timber brace

<img src="../../assets/rsTimberJoint/timber-brace.png" alt="Knife plate for a timber brace" width="300" loading="lazy" />

Pick the main member and brace separately. Bring the centre of the brace end to the side of the main member.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Connection length | TimberBrace.Depth | Length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Knife plate thickness | TimberBrace.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Bolt radius | TimberBrace.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| First bolt end distance | TimberBrace.BoltEdge | Length (mm) | 70 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Plate edge distance | TimberBrace.PlateEdge | Length (mm) | 35 | 0.001–1000000; also > 2 × document tolerance in mm | From hole centre to plate edge. |
| Slot and hole allowance | TimberBrace.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Truss gusset

<img src="../../assets/rsTimberJoint/truss-gusset.png" alt="Truss gusset" width="300" loading="lazy" />

Pick one continuous chord and two to six coplanar web members. Their axes must converge and their end centres must sit on the chord face.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Connection length | TrussGusset.Depth | Length (mm) | 300 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Gusset thickness | TrussGusset.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Bolt radius | TrussGusset.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| First bolt end distance | TrussGusset.BoltEdge | Length (mm) | 70 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Plate edge distance | TrussGusset.PlateEdge | Length (mm) | 35 | 0.001–1000000; also > 2 × document tolerance in mm | From hole centre to plate edge. |
| Fit and hole allowance | TrussGusset.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Roof ring and tie rods

<img src="../../assets/rsTimberJoint/roof-ring-tie.png" alt="Roof ring and tie rods" width="300" loading="lazy" />

Pick two adjoining roof beams and then the left and right anchors. Sloped beams use their underside centres. Inside faces of separate posts can also serve as anchors.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Connection length in beam | RoofRingTie.Depth | Length (mm) | 280 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Steel thickness | RoofRingTie.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Timber bolt radius | RoofRingTie.BoltRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| First bolt end distance | RoofRingTie.BoltEdge | Length (mm) | 70 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Lug tip radius | RoofRingTie.LugRadius | Length (mm) | 40 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| Pin radius | RoofRingTie.PinRadius | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| Lug clearance | RoofRingTie.LugDrop | Length (mm) | 60 | 0.001–1000000; also > 2 × document tolerance in mm | From the lower inside corner of the roof to the top of the lug. |
| Pin to disc centre | RoofRingTie.Drop | Length (mm) | 320 | 0.001–1000000; also > 2 × document tolerance in mm | Increases automatically to accommodate the ties. |
| Disc outer radius | RoofRingTie.DiskRadius | Length (mm) | 90 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| Central hole radius | RoofRingTie.HoleRadius | Length (mm) | 25 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| Hanger and tie radius | RoofRingTie.RodRadius | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| Anchor plate width | RoofRingTie.AnchorWidth | Length (mm) | 140 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Anchor plate height | RoofRingTie.AnchorHeight | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Timber embedment | RoofRingTie.Embed | Length (mm) | 80 | 0.001–1000000; also > 2 × document tolerance in mm | Depth into the support. |
| Fit and hole allowance | RoofRingTie.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |

### Timber beam on a concrete wall

<img src="../../assets/rsTimberJoint/wall-seat.png" alt="Timber beam on a concrete wall" width="300" loading="lazy" />

Select the beam and one supporting wall or plane. The end must meet the face. Only the beam is machined.

| Display name | Parameter | Type | Default | Range | Description |
| --- | --- | --- | --- | --- | --- |
| Backplate width | WallSeat.Width | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Plate height | WallSeat.Height | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Seat and plate depth | WallSeat.Depth | Length (mm) | 250 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Stiffener height | WallSeat.BraceHeight | Length (mm) | 180 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Steel thickness | WallSeat.Thickness | Length (mm) | 10 | 0.001–1000000; also > 2 × document tolerance in mm |  |
| Bolt radius | WallSeat.RodRadius | Length (mm) | 8 | 0.001–1000000; also > 2 × document tolerance in mm | Enter the radius, half the diameter. |
| Wall embedment | WallSeat.Embed | Length (mm) | 140 | 0.001–1000000; also > 2 × document tolerance in mm | Depth into the support. |
| First bolt end distance | WallSeat.BoltEdge | Length (mm) | 60 | 0.001–1000000; also > 2 × document tolerance in mm | From the member end to the first bolt centre. |
| Fit and hole allowance | WallSeat.Clearance | Length (mm) | 1 | 0.001–1000000; also > 2 × document tolerance in mm | Allowance at mating faces, slots or holes. |
