# Residential Component Palette — Blender authoring experiment

This is the editable authoring work for the first pristine residential wall bay. It is separate from the runtime playground in `sandboxes/residential-palette-playground/` and is not a decision about the core engine, renderer, or component schema.

## Authoring source

Open [wall-bay-01-pristine.blend](wall-bay-01-pristine.blend) in Blender. Keep this repository copy as the working model.

- Frame 1: assembled wall bay.
- Frame 60: exploded inspection pose of the same parts.
- Named component collections group structural backing, concealed services, facade, slatted lighting, and hardware. Photography staging is separate from component geometry.
- Nominal dimensions are approximately 2 m wide by 2.4 m high; this is a provisional design, not a dimensional standard.
- Materials, geometry, modifiers, pipe curves, lights, and basic assembly custom properties are stored in the file; no external source textures or linked Blender libraries are required. The render output path is relative to this project.

The Blender file is an editable source artifact, not a compiled asset. Keep generated images, backup files, and runtime exports out of the repository.

## Next exploratory work

Work on the visual components and their metadata, beginning with an individual wall cladding panel. Identify independently meaningful parts, assign semantic roles and mathematical/parametric construction descriptions where they are known, and explicitly flag unclassified parts or unknown geometry recipes. Do not assume a tessellated mesh's primitive intent.

Explore metadata in the Blender file itself (custom properties, hierarchy and eventually explicit connector objects). Treat possible shape recipes, identifiers, and schemas as provisional until reviewed. Keep the geometry definition distinct from any future rendering representation and keep visual styling distinct from construction semantics.

Blender-to-runtime import/export, hybrid rendering experiments, additional component families, and a permanent schema are deferred. No runtime code is changed by this source commit.

## Project context

- [Architectural atmosphere](../architectural-atmosphere/README.md)
- [Semantic construction grammar](../semantic-construction-grammar/README.md)
- [GPU procedural reuse](../gpu-procedural-reuse/README.md)
- [Residential Palette Playground](../../sandboxes/residential-palette-playground/README.md)
- [Asset policy](../../docs/ASSET_POLICY.md)
