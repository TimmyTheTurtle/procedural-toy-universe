# Residential Palette Playground

An independent playground for exploring **intelligent component palettes** for a residential hallway and apartments. It starts from a copy of the [Rendering Sandbox](../rendering-playground/README.md), so its rendering and editable wall experiments can develop independently. It is a sandbox, not the core project or a commitment to its architecture or stack.

## Run it

Requires the .NET 10 SDK and a browser with WebGPU support. From the repository root:

```sh
dotnet run --project sandboxes/residential-palette-playground/ResidentialPalettePlayground.csproj
```

Open <http://localhost:5292>. HTTPS uses port 7111. WebGPU needs localhost or another secure context. The original rendering sandbox remains available separately on port 5291.

In VS Code, select **Residential Palette Playground** in **Run and Debug** and press F5. **All three playgrounds** starts this playground and both existing sandboxes together. Remote port forwarding labels port 5292 for this playground.

## What works now

The default view is the issue #24 rendering diagnostic, not a complete hallway: two instances of the Blender-authored `luminaire-angled-louver-01`, two receiving-wall instances from `wall-bay-02`, and one clearly provisional movable occluder. The one-time checked snapshot contains evaluated triangle positions/normals and portable base-color, roughness, metallic and emission values from the committed Blender source. It records source identity and the source SHA-256; the browser does not read `.blend` files and this is not an importer or runtime compiler.

The diagnostic uses one orthographic directional-light depth map and two 170-degree perspective depth maps, one per local fixture. The local maps are independent: moving or toggling one fixture light changes that map; changing occluder geometry invalidates all three. Main shading uses 3x3 comparison filtering, depth bias, and a 0.18 minimum visibility floor. The previous reference-scene SDF ambient occlusion and analytic slat-shadow approximation are not part of this path. Each local source is a point-source approximation rather than an omnidirectional cube-map implementation.

Switch between the inherited first-person and orbit controls. In first person, click the viewport and use W/A/S/D or arrow keys to walk and drag to look; on touch, drag to look and use the on-screen movement buttons. These controls and bounds are reused from the earlier provisional scene and are not the navigation/collision result for #28. The X/Y/Z controls set the directional light's direction; fixture and occluder controls exist only to inspect shadow invalidation.

Choose **Wall component** to inspect a concept-scale layered wall. **Explode wall** separates its frame, backing, service runs, facade and accent; **Reassemble** restores them. This is a visual inspection layout, not an in-world change or generated geometry outside a fixed volume. Dimensions and details are provisional. The **Graphics** menu provides resolution and shadow quality settings. In orbit mode, use mouse drag to orbit, right-drag or Shift-drag to pan, and scroll to zoom; on touch, drag to orbit and use two fingers to pan and pinch to zoom.

Optional wall components remain available in **Wall component** mode: an angled light panel, facade trim, base vent, access hatch, illuminated indicator, surface conduit with clamps, hidden service runs, and an accent strip. They are the pre-existing provisional visual assembly, not the issue #24 authored-fixture snapshot. The viewport overlay reports the current canvas resolution, visible shape count and displayed triangle count. The renderer sleeps when idle, so idle is not a performance result; shape/triangle counts exclude shadow-pass draws.

There is no public renderer selector or manual editing interface. A selectable component palette, runtime compiler, verified hallway arrangement, apartment doorways, semantics, intelligent connections, navigation/collision result, persistence and final integration remain future or sibling-issue work. The implementation still contains inherited experimental modes and shaders; the standalone [Rendering Sandbox](../rendering-playground/README.md) retains its comparison interface and was not replaced.

### Issue #24 behavior matrix

| Behavior | Preserved | Changed or isolated | Omitted / limitation |
| --- | --- | --- | --- |
| Geometry | Triangle surfaces and analytic face normals | Evaluated Blender wall/luminaire triangles from a checked static snapshot | No runtime `.blend` reader, importer, compiler, permanent schema or complete kit inventory |
| Materials | Material IDs remain separate from geometry | Portable base color, roughness, metallic and emission intent are uploaded as GPU material records | Arbitrary Blender nodes/textures are not evaluated; unsupported node types remain diagnostics in the snapshot |
| Directional shadow | Generated depth map, cache keys, depth bias and filtered lookup | The map covers the diagnostic scene rather than the old reference-hatch bounds | No performance claim beyond this scene |
| Local shadows | Generated depth resources and comparison filtering | One independently invalidated 170-degree perspective map for each of two fixture sources | Not an omnidirectional point-light/cube-map path and not a general N-light system |
| Reference coupling | None required by the new hallway shader | Standalone material/lighting/shadow WGSL is used | SDF AO, SDF material lookup, hatch controls, reference dimensions and analytic slat shadows are omitted |
| Caching | Camera/brightness-only redraws reuse valid maps | Local source changes refresh only that source; geometry changes invalidate all maps | No cross-frame shader-result, impostor or lighting cache |

The checked data module is the #22/#26 stub for this issue, and the fixed
two-fixture placement is the #23 stub. They are not implementations of those
issues. #25 remains responsible for combining a future runtime compiler,
verified arrangement, rendering result and navigation. The approved plan and
replacement boundaries are recorded in the #24 issue.

### Browser and device observation

Verified in the VS Code integrated browser on 2026-12-23:

- Windows 10, VS Code Insiders 1.152, Electron 45.8.2 / Chrome 156; WebGPU adapter reported Qualcomm Adreno 7xx, 12 logical processors and 16 GB `navigator.deviceMemory`.
- 5 shapes and 7,620 displayed triangles at 1,313 x 1,340 canvas pixels (656 x 670 CSS pixels at DPR 2), with 512 x 512 shadow maps.
- The standalone WGSL compiled without a browser diagnostic. Disabling fixture 1 visibly changed the corresponding receiving wall while fixture 2 remained active. Moving or removing the provisional occluder updated geometry; removing it changed the overlay to 4 shapes and 7,608 triangles.
- Switching from the hallway diagnostic to the existing Wall component view and back completed without a WebGPU error; the wall view reported 27 shapes / 324 triangles before returning to 5 shapes / 7,620 triangles.
- Twelve post-warmup control updates produced a 16.75 ms median interval to the next `requestAnimationFrame`, with 16.2–16.9 ms observed range. This is a submission/UI-to-frame callback observation, not GPU timestamp execution time and not a universal performance result.
- Slatted-fixture lighting and occlusion were visible, but the final optical quality is not certified: the test uses one 170-degree perspective sample direction per local source, 512-square maps, a simple point-source approximation and a fixed camera/arrangement.

## What we want to explore

Build a coherent, initially well-kept hallway with attached apartments, then experiment with later additions, repairs, exposed services, and wear. A useful first scene could be a short hallway and two different apartments; this is a proposed experiment, not a fixed milestone or layout.

Candidate palettes, in no required implementation order:

- **Structure and enclosure:** walls, corners, floors, ceilings, columns, openings and windows.
- **Circulation:** corridor sections, entrances, doors, thresholds, junctions and stairs.
- **Finishes:** coordinated cladding, floor finishes, trim and recessed surrounds.
- **Lighting and screens:** fixtures, housings, recesses, grilles, slats and diffusers that create expressive light and shadows.
- **Apartment fixtures:** counters, sinks, bathroom fixtures, storage and utility panels.
- **Furniture and occupation:** beds, seating, tables, shelves and personal objects.
- **Building services:** vents, access panels, concealed service routes and appropriate exposed pipes.

## What “intelligent” could mean

Explore components carrying useful dimensions, optional attachment interfaces, roles, capabilities and requirements. A doorway could describe its opening and clearance; a light could describe its mounting and power need. Larger assemblies and patterns could describe how parts combine into entrances, rooms and connected hallways. The goal is to make composition understandable and useful; exact metadata, validation, behavior, simulation, and user interface are open questions, not implemented contracts.

Keep the original structure and later interventions distinguishable where useful. Avoid making all spaces uniformly dirty or assuming exposed infrastructure always means a retrofit. Visual styling, connection geometry, and procedural rules remain separate. Preserve committed player-observed geometry and edits, fit generated content inside fixed bounds, and retain optional grids, connectors and free placement as project principles; this initial sandbox does not yet implement all of them.

## Related context

- [Architectural atmosphere and visual reference](../../research/architectural-atmosphere/README.md) — lighting, component relationships and layered history.
- [Semantic construction research](../../research/semantic-construction-grammar/README.md) — assemblies, patterns, requirements and capabilities.
- [Construction Grammar Sandbox](../modular-apartment-playground/README.md) — independent manual wall-placement experiments.
- [Rendering Sandbox](../rendering-playground/README.md) — original source of the renderer and reference scenes.
- [Asset policy](../../docs/ASSET_POLICY.md) — references are inspiration; importing third-party assets requires prior approval and provenance review.

## Validation

```sh
node --test sandboxes/residential-palette-playground/tests/*.test.mjs
dotnet build sandboxes/residential-palette-playground/ResidentialPalettePlayground.csproj --configuration Release
```

The tests include the inherited rendering/input checks, checked-snapshot shape/material checks, standalone-shader checks, per-light cache invalidation, geometry invalidation, and a check that construction walls produce the shadow mesh. They do not establish that runtime compilation, complete authored-kit coverage, hallway composition, navigation/collision or final integration exists.

## Authored component palette handoff

The editable [Blender research source](../../research/residential-component-palette/README.md) explores five wall bays, detachable luminaires, profile-extruded ribs, floor cassettes and end windows. The #24 snapshot uses source digest `2f08082520559fdff71eea12f11ea4ee815a29a1b559bb5ef107fbfd1196b5c7` and the existing Blender-to-playground coordinate convention from the [working format](../../research/residential-component-palette/FORMAT.md). It is an issue-local derived test input, not a replacement for the native source, mathematical recipes, material definitions or [engineering handoff](../../research/residential-component-palette/HANDOFF.md).

Future runtime consumption can replace the static data module with triangles, materials, source/instance identity, instance transforms, lights and bounds produced by #22/#23. Until that happens, externally supplied runtime-compiled triangles and repeated fixtures are described interfaces only, not demonstrated importer/compiler support.
