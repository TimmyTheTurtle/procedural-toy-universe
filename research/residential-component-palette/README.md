# Residential Component Palette — Blender authoring experiment

Editable source research for clean, modular residential construction. The kit grew from one pristine wall bay into a palette of different walls, detachable fixtures, constant-section ribs, floor cassettes, end windows, and a standard/double-wide hallway fit experiment. It is separate from the runtime [Residential Palette Playground](../../sandboxes/residential-palette-playground/README.md). It is not a core engine, renderer, or permanent component schema decision.

## Start here

- [Engineering handoff](HANDOFF.md) — user decisions, scene/asset inventory, save/sync status, next actions and Christmas merge gate.
- [Working component format and translation plan](FORMAT.md) — preserve native mesh and mathematical geometry together, shape recipes, semantic metadata, coordinates, and staged adapter work for all three playgrounds.
- [Rendering experiments backlog](RENDERING_EXPERIMENTS.md) — deferred repeated-detail hybrid rendering, optical comparison and GPU-reuse questions. Keep this work separate from authoring.

**Important:** these documents describe the latest Blender authoring session, but the file committed on GitHub must be independently checked for the new scenes. The initial committed model contains only Wall Bay 01. See the handoff for how to verify and reconcile the source before merging.

## Editable authoring source

Open [wall-bay-01-pristine.blend](wall-bay-01-pristine.blend) in Blender, using the repository copy as the working model. The historical filename is retained for continuity.

- Original bay: frame 1 assembled, frame 60 exploded inspection pose; approximately 2 m wide x 2.4 m high. Named collections distinguish visual/structural backing, demonstration conduits, facade, light, hardware and photography staging.
- Later scene gallery and fit previews: see the [inventory](HANDOFF.md#model-inventory-from-the-authoring-session). All dimensions, roles, physical connections and support/service assumptions are provisional unless verified.
- Native materials, editable mesh/curve data and modifiers, parent/collection hierarchy, and custom properties belong in the Blender source. No external source texture or linked Blender library was required for the initial commit; recheck the updated file.
- Preserve both source geometry and independent local mathematical shapes/transforms, retaining identity and physical definitions independently of appearance/renderer. Unknown semantics or geometry are explicit rather than fabricated.
- Keep generated renders, backup files, compiled/exported runtime assets, and temporary recovery/staging files out of the repository. The .blend is editable source, not a compiled asset.

## Project context

- [Architecture](../../docs/ARCHITECTURE.md)
- [Architectural atmosphere](../architectural-atmosphere/README.md)
- [Semantic construction grammar](../semantic-construction-grammar/README.md)
- [GPU procedural reuse](../gpu-procedural-reuse/README.md)
- [Rendering Sandbox](../../sandboxes/rendering-playground/README.md)
- [Residential Palette Playground](../../sandboxes/residential-palette-playground/README.md)
- [Construction Grammar Sandbox](../../sandboxes/modular-apartment-playground/README.md)
- [Asset policy](../../docs/ASSET_POLICY.md)

No runtime import/export or sandbox code change is included in this authoring handoff. Future work should be explicitly scoped, verified in incremental experiments, and keep source data and rendering technique independent.
