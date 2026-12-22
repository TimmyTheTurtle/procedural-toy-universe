---
name: ptu-blender-authoring
description: Author, inspect, classify, refine, and render original editable components for Procedural Toy Universe using Blender MCP. Preserve mathematical shape definitions and transforms alongside original geometry; distinguish appearance, semantics, interfaces and function; verify authoring changes without prematurely exporting to a runtime. Use for PTU Blender files, hallway and building components, metadata audits, and design review renders.
---

# PTU Blender authoring

## Scope and preflight

1. Locate the current PTU checkout, branch/worktree and intended `.blend` source. Read applicable `AGENTS.md` instructions and relevant design, asset-policy and component documentation. Consult `Component geometry design decisions.md` if available. Do not assume previous sessions' paths or model states remain correct.
2. Discover the Blender MCP tools and inspect the connected Blender instance before changes: active file, scene, units, hierarchy, collections, existing objects, transforms, modifiers, materials, and metadata. Inspect in manageable batches. Verify the active file is the intended source; do not replace, reload, or overwrite unsaved user work.
3. Initially report what is known, what can be done autonomously, and genuinely blocking questions. Make routine reversible decisions; do not ask the user to define a component's eventual function simply to describe its shape or appearance.

## Authoring rules

- Keep the original editable Blender mesh, native curve, parametric operations, materials, named components, hierarchy, origins and local transforms. Never discard or bake away the editable source merely to obtain mathematical or runtime geometry.
- Maintain independently readable mathematical definitions alongside geometry. Start with reusable **shapes and transforms**: local shape parameters, local translation/rotation/scale, and hierarchical parent-relative placement. Keep coordinate conventions, origins and units explicit. Introduce grouping, constructive solid geometry (union, difference, intersection), sweeps, extrusions, repetition/instancing, and mesh fallback only as actual components require them. This is an evolving vocabulary, not a finalized schema.
- Derive recipes from observed base geometry and modifier history, not object names. Distinguish base from evaluated geometry, approximate from verified recipes, and true subtractive holes from overlay marks. Preserve unsupported details as meshes and flag them rather than inventing mathematical equivalence.
- Separate geometry, transforms, appearance, semantic classification, connection interfaces, functional purpose and requirements. Use stable IDs independent of display names. Group multi-object parts and repeated details only with evidence. Do not invent utilities, load-bearing systems, service media, interfaces, ratings or other physical functions. Keep unknown purpose unspecified and explicitly identify concept or demonstration geometry.
- Use the approved residential visual direction: pristine, carefully constructed, original modular components; consistent materials, crisp mating edges, convincing details and credible light interaction. Preserve separable, editable subassemblies, use non-destructive modeling where practical, and render review views when requested. Treat reference imagery as inspiration, not as proprietary assets to recreate.
- Stay renderer-independent. Mathematical descriptions must not assume that the eventual runtime uses meshes, signed distance functions, ray marching, instancing or a specific hybrid. Do not implement runtime export/import, change the running application or begin rendering experiments unless specifically requested. Keep deferred ideas on the separate backlog.

## Metadata workflow

- Inspect the file's current schema and embedded notes. Wall Bay 01 uses draft `ptu_` properties: `ptu_id`, `ptu_logical_id`, `ptu_semantic_kind`, `ptu_entity_level`, `ptu_semantic_status`, `ptu_geometry_kind`, `ptu_geometry_status`, `ptu_geometry_recipe`, `ptu_parent_id`, `ptu_variant_status`, `ptu_review_note`, and optional appearance, repeat, realization, and functional-requirement fields. Reuse existing IDs and conventions; do not silently replace them or treat draft fields as a finalized import contract.
- Store recipes as structured, text-friendly custom properties (for example JSON) describing local dimensions/profiles/paths and supported composition operations. Blender's authored transforms can supply placement; document the convention rather than duplicating potentially inconsistent values. Do not claim every detail has a lossless reconstruction unless verified.
- In Wall Bay 01, conduits and framing are demonstrations, not an established utility network or internal wall structure. The only currently established utility requirement is electrical power for the luminaire; delivery, connectors and ratings remain undefined. Treat this as the current design state, not an assumption for other assets.
- Distinguish render-only cameras, studio geometry and photography lights from authored asset parts; identify hidden or alternative design variants separately. Inspect actual collection and object membership.

## Execute safely with Blender MCP

- Prefer focused MCP operations when sufficient. Use Blender Python through MCP for precise custom properties, audits, and batch work when needed. Follow tool documentation; validate mode, selection, data sharing, coordinate spaces and units before operations. Don't destructively modify objects without confirmation.
- Capture a baseline before edits. After metadata changes, verify the relevant geometry, topology, transforms, hierarchy, collections and visibility remain unchanged. For modeling changes, verify intended dimensions, modifier results, repeat placement, assembly appearance and variants; render relevant views on request. Where practical validate mathematical recipe reconstruction against actual geometry and report what remains approximate or unverified.
- Respect filesystem and network permissions. Do not use Blender's Python interpreter or other tools to bypass them. Save to the intended source only when permitted; otherwise ask the user to save the active Blender file. Verify the actual on-disk file, not just the connected scene or dirty flag. If making a recovery copy, use an authorized location and preserve the active source path/state.
- Before committing or syncing, confirm the intended branch and user authorization. Keep generated renders, exports, caches, backups and compiled artifacts out of version control unless project policy or the user requires them. An editable `.blend` is authoring source, not a compiled runtime artifact.

## Report and continue

Report the actual source path, edits, preserved geometry, recipe/semantic coverage, unresolved or demonstration-only components, verification, save status and any required user action. Distinguish draft recipes from verified mathematical reconstruction and from runtime export. Record newly agreed decisions for future sessions without treating proposals as approved requirements.
