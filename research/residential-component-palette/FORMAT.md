# Component authoring and translation format — working convention

**Status:** descriptive of the December 2026 authoring experiment, with a proposed neutral translation contract. Neither this document nor a Blender custom property is an approved core schema. Inspect the actual current saved model; names, variants and recipe key shapes evolved during the session. No importer or exporter is implemented. [Handoff](HANDOFF.md).

## The essential separation

Each reusable part/assembly can have multiple kinds of information:

| Concern | Meaning | Example |
| --- | --- | --- |
| Stable identity | Source object, logical part, asset and instance identity (not the display name) | one slatted fixture with separately addressable blades |
| Shape definition | Mathematical construction in local space, plus transforms | rectangular profile minus two rectangular cells; extrusion along length |
| Native source | Authoritative editable mesh/curve, non-destructive modifiers, transforms, material assignments | Blender mesh of a true hollow section |
| Semantic form | What it appears to be | cladding panel, louver, collar, unidentified fitting |
| Function and state | Known purposes/requirements; explicitly unknown where unresolved | luminaire requires power; conduit purpose unknown |
| Appearance | Finish, material/color/roughness/emissive intent | pristine ivory powder coat, ochre accent, warm diffuser |
| Placement/connection | Geometric mount pose, bounds, optional explicit exposed interfaces | planar surface mount; not an electrical connector |
| Rendering representation | Independently chosen derived form; not domain identity | triangle mesh, analytic CSG, SDF, repeated detail, impostor |
| Provenance and validation | Representation version, source reference, status, mismatch evidence | base geometry verified, evaluated bevel not reconstructed |

Maintain **both** the native source and the mathematical description, in parallel. Do not replace the original mesh by an analytic approximation, or flatten the assembly to a mesh and discard shape/transform data. Publication to a sandbox, a future engine, or a renderer-specific GPU buffer is a derived step. Renderers may differ without redefining what a piece is. Physical bounds, collision/clearance, and editable state belong to the construction model, not the renderer.

## Blender authoring convention

Objects and underlying datablocks are distinct. An instance can share data; avoid editing shared mesh data unintentionally. Source collections/assembly roots define components; review scenes and collection instances position them for inspection. A root may be an Empty with child parts. Treat the collection instance transform, source collection instance offset, object parent inverse, object transform, and nested hierarchy as real transforms, not display labels.

The authoring experiment uses custom properties prefixed `ptu_` on Blender objects. These survive in the .blend. Some values are scalar properties, others JSON-encoded strings; read and validate types rather than guessing. Not all earlier objects carry all newer keys. Examples of the field families introduced during work:

| Family | Observed/working property names | Treatment |
| --- | --- | --- |
| Identity | `ptu_id`, `ptu_logical_id`, `ptu_asset_id`, `ptu_parent_id` | Object ID is independent of logical part ID; e.g. several meshes visually compose one screw. Retain source identifiers; derive instance identity separately. Inspect for missing IDs and duplicates before migration. |
| Category | `ptu_entity_level`, `ptu_semantic_kind`, `ptu_semantic_status` | Separate assembly roots, components, render representations and interface references. Use explicitly unknown/unresolved/provisional statuses as appropriate. Do not assume every object is a physical component. |
| Shape | `ptu_geometry_kind`, `ptu_geometry_status`, `ptu_geometry_recipe` | The recipe is JSON and describes **object-local base geometry**, typically before modifiers; verify its syntax/status and preserve the source. Older and newer variants may differ in key names. |
| Relationships / variants | `ptu_variant_status`, `ptu_variant_of_id`, `ptu_width_derivation`, `ptu_section_parameterization`, `ptu_nominal_module_dimensions_m` | Identify derived versions and their parameter changes rather than assuming interchangeable visual scale. |
| Repetition | `ptu_repeat_group` and related repeat index/count/step/status metadata | Group the source and repeat transforms; verify exact member properties, count, interval and bounded extent from file. Do not erase individually addressable parts. |
| Realism and requirements | `ptu_realization_status`, `ptu_design_intent`, `ptu_functional_requirements`, `ptu_service_medium`, `ptu_review_note` | Distinguish demonstration-only, conceptual and verified geometry. Only identify known functions. |
| Mount and constraints | `ptu_mount_plane`, `ptu_provisional_clearance_m` | Geometric reference and provisional fit, not yet validated universal connection protocol or engineering rating. |
| Presentation | `ptu_appearance_materials`, `ptu_review_only` | Retain materials separately from function; exclude preview objects, staging, superseded hidden items, cameras, sky/context and photography unless explicitly needed for render tests. |

A future migration should normalize statuses and record unknown/unsupported values, never silently reinterpret them. The attached native mesh/curve, modifiers and real transformation hierarchy are part of the source record; preserve them even if a proposed adapter cannot handle them.

### Mathematical geometry practices

The working recipe envelope contains a base shape, optional ordered operations (bevel, weighted normals, etc.), coordinate-space and transform-source references, and verification notes. This example is **illustrative**, not a serialized export of a specific object or a finalized schema:

```json
{
  "base": {
    "type": "cuboid",
    "center_xyz_m": [0, 0, 0],
    "size_xyz_m": [1.2, 0.08, 0.9]
  },
  "operations": [
    { "type": "edge_bevel", "width_m": 0.004 },
    { "type": "weighted_normals", "geometry_change": false }
  ],
  "coordinate_space": "object_local_before_modifiers_m",
  "transform_source": "Blender object transforms and parent hierarchy",
  "verification": "Illustrative; compare against actual saved mesh before use."
}
```

Conceptual CSG (constructive solid geometry) combines additive union, difference/subtraction and intersection of explicit primitive solids. An extrusion is a particularly useful construction primitive, not just a display mesh. Use the most truthful shape family, and carry enough parameters to recover the intended shape. A chamfered rectangle, for instance, can be a rectangle less four corner triangles or an ordered polygon. Keep a real aperture as a subtraction, instead of a black plate that merely looks like an opening. A dark mark or demonstration vent is not evidence of a hole.

Shape families used in the work (inspect recipe fields for exact version; not exhaustive):

- `cuboid`: center and dimensions in meters.
- `regular_polygon_prism`: regular polygon section, side count/radius/phase and axial extent; screws/fastener marks may be merely visual.
- `chamfered_rectangle_extrusion`: section plane, outer dimensions, corner cuts, and axial extent.
- `chamfered_profile_ring_extrusion`, `polygon_profile_ring_extrusion`: outer profile minus explicitly defined inner profile(s), then extrude (represent actual openings).
- `circular_profile_bezier_sweep`: path/control points and handles, circular cross-section/radius; keep native curve.
- `extrude_profile` (recipe operation/family): ordered 2D profile on XY or XZ, axis and min/max; support general polygonal sections and difference profiles, preserving coordinate convention.
- `multi_void_profile_extrusion`: shape formed from outer cross-section minus multiple voids. For the floor cassette: outer 0.125 x 0.115 m rectangular section; two 0.045 x 0.091 m inner rectangles centered laterally at +/-0.028 m; 1.95 m along Y. Three profiles at X=-0.5, 0, +0.5 m in the 1.5 m cassette. Mesh has real longitudinal open cells.
- `mitered_constant_section_extrusion` / `constant_section_extrusion_with_mitered_ends`: a section carried along an axis/path, with mitered end loops and explicit local end-plane geometry. Preserve section, axis orientation, path/endpoints, length, and end-cut/miter definition. Reconstruct the evaluated surface separately from a bevel. The portal has five connected members; the wide version lengthens headers and translates sides rather than scaling profile thickness or slat pitch.
- Custom/unsupported geometry: keep original mesh, record absence/reason of recipe, export a mesh fallback only when authorized. No falsely precise inferred primitive.

The actual recipe's local coordinate space must correspond to the actual native geometry and unapplied transform. Base-shape verification is **not** evaluated mesh/normal/material verification. Test with base-local bounds and vertex distances (prior exact comparisons used a small meter-space tolerance on the order of 2e-6 m; choose/justify a tolerance for each operation). Test polygon holes, face winding, manifold boundary where intended, and topology separately. Check bevels, weighted normals, material indices, native curves and render meshes independently. If a mesh/recipe is later modified, verify/reconcile both, do not auto-overwrite either.

## Coordinate and transform contract

- Source convention: meters in Blender, Z-up, corridor width X, length Y, floor walking surface Z=0. A surface fixture's closed rear mount plane is local Y=0, rear normal +Y, visible front -Y. This is a geometric convention, not a connection guarantee.
- Use evaluated object matrices/hierarchy in the correct assembled scene/frame, preserving parent inverse; do not treat source gallery placement as assembly coordinates. Where the source collection uses an instance offset, the placement includes subtracting that offset before the instance rotation/translation. A collection instance of a component root is not an independently authored mesh.
- Construction Grammar Sandbox uses Y-up, XZ ground plane Y=0, initially walls along X, base-center pivot. For a first adapter, explicitly choose and test a right-handed basis (candidate maps Blender (x,y,z) to sandbox (x,z,-y)), then apply it consistently to matrices, normals, pivots, bounds, mount axes, direction vectors, and winding. Do not merely swap vertex coordinates. Check the Rendering and Residential playgrounds' actual camera/handedness/mesh conventions in their code before adopting it. This transformation is a proposal, not a committed shared API.
- Preserve reusable definition data separately from world instances. Explicitly test parent rotation, nonuniform scale, shared meshes, collection offset, negative/reflective transforms (or reject with a diagnostic), and nested assembly placement. Scaling the width of a whole portal is prohibited for authored width variants; it changes geometry that is meant to remain constant.

## Proposed neutral intermediate description for a translation test

Start with a human-reviewable, deterministic text manifest next to or derived from the native .blend, with a version and source digest; keep the original binary authoring source. The following is a **proposed contract boundary**, not literal existing `ptu_*` keys and not an export format standard:

- Asset definition: stable ID, revision/source hash, nominal bounds, source scene/collection/root reference; child sequence/IDs.
- Component definition: stable object ID and logical part ID, local geometry recipe and native mesh/curve reference, modifier information and shape-validation status, local transform matrix (explicit units and convention).
- Assembly/instances: parent IDs, composition, transforms, repeat count/axis/spacing or explicit transforms and individual logical identities; optional variants with parameter substitutions.
- Semantic category/status, realization status, known requirements/capabilities, uncertain or unknown fields. Separate appearance/material record.
- Geometric interfaces: local pose, extent, clearance, exposed/not exposed, compatibility only when known. No implicit electrical/fluid graph.
- Rendering choices derived externally, including fallback mesh and sampling representation; a manifest must preserve meaning and geometry no matter which renderer consumes it.

Use repository existing languages and libraries for the bounded experiment. A neutral JSON manifest and optional geometry payload are candidates; glTF/GLB may convey evaluated mesh/material/transform data, but neither a mesh file nor a Blender render guarantees retention of semantics, analytical recipes or source editability. Don't choose a permanent schema or add dependencies without approval. Do not package compiled assets permanently in the source research folder. Provide diagnostics on unsupported, missing, conflicting, unknown or unverified data. Never auto-export every Blender scene or silently treat preview/emitter/lights as physical parts.

## Translation & playground integration — staged next work, not implemented

**Gate A — reliable read-only extraction.** Inspect saved authoring source in Blender; list source components and identities, resolve actual custom property types, confirm dimensions and transforms, and compare live/disk. Produce an inspectable test manifest for a single cuboid/cladding and a true profile ring or floor profile. Both native source and shape recipe remain intact. Unit-test deterministic ordering, units, local/world conversion, unique/missing IDs, parent and instance transforms, and unsupported fallback. Validate base geometry against Blender and document evaluated modifiers as separate fidelity requirements. Include no rendered scene dressing.

**Gate B — Rendering Sandbox** (`sandboxes/rendering-playground`, port 5291). Read its [README](../../sandboxes/rendering-playground/README.md) and relevant WebGPU/scene code/test paths; retain current comparison modes, performance baseline, and interaction. Add a small isolated experiment that feeds the same component description to triangle generation and one analytic representation, with consistent shape, materials, camera, light, shadows and bounds. Use true ring/void and repeated slat as diagnostic examples. Test the mesh/analytic hybrid separately per [backlog](RENDERING_EXPERIMENTS.md). Do not replace the established renderer or benchmark scenes; no new renderer decision.

**Gate C — Residential Palette Playground** (`sandboxes/residential-palette-playground`, port 5292). Its existing six-bay hall and wall exploded concept are distinct from Blender and run using triangle geometry/shadow maps per D-020. It already approximates per-fixture slat shadows analytically, so compare rather than assume this needs replacement. Import one validated wall and independent light first; map neutral definitions to the current renderer and scene state. Next assemble 3 m and 6 m variants using identical wall/fixture/floor definitions and length-derived ribs; check floor coverage counts, closure, aperture, end window and placement. Maintain current camera/touch/graphics behavior. Confirm actual first-person and orbit browser appearance; do not silently alter previous persistent observations or selection identity. No service network, automatic apartment generation, or final renderer choice is implied.

**Gate D — Construction Grammar Sandbox and future playgrounds** (`sandboxes/modular-apartment-playground`, port 5290). Its editable fixed wall type (2 length, 2.4 height, .14 thickness) and optional snapping are a separate research baseline. Test definitions as editable instances with correct pivots/bounds; add explicit optional connector semantics only when approved and validated. Preserve undo/redo, free placement, and separation of construction state from GPU state. Future experiments should consume the same neutral source definitions and not fork semantic truth. Support nested blueprints that expose selected connectors, and ensure generated geometry fits authoritative hulls. No implicit conversion of imported cladding into a load-bearing or service-connected object.

**Acceptance checks per authorized increment:** run existing sandbox Node tests and .NET Release builds; add dependency-free tests for the new adapter/recipe math/identity/transform and failure cases; run the browser at localhost or another secure context. Use existing repo [sandbox interaction baseline](../../sandboxes/README.md) and test deployment skill. Compare visual and numerical reference; distinguish source mesh, evaluated mesh, analytic surface and runtime collision. Record observed rather than presumed compatibility, timing, limitations and next action. Keep each phase reversible and separate from the documentation/model merge.
