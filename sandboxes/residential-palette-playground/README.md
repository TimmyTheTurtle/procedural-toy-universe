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

The playground displays one concept-scale layered wall using triangle geometry and a directional shadow map. **Explode wall** separates its frame, backing, service runs, facade and accent for inspection; **Reassemble** restores them. This is a visual inspection layout, not an in-world change or generated geometry outside a fixed volume. Dimensions and details are provisional. The **Graphics** menu provides resolution and shadow quality settings. Use mouse drag to orbit, right-drag or Shift-drag to pan, and scroll to zoom; on touch, drag to orbit and use two fingers to pan and pinch to zoom.

Optional components can be toggled: an angled light panel with grille, service runs, and an accent strip. The light uses an emissive appearance only: it does not yet illuminate the wall or cast light through its slats. Shadows visible on the wall are from the directional light. The viewport overlay reports the active render method and graphics settings, not frame rate or GPU timing.

There is no renderer selector or manual editing interface. A selectable component palette, generated rooms, apartment doorways, semantics, intelligent connections, and persistence remain future work. The service runs are illustrative geometry, not functional networks. The old reference-scene SDF ambient occlusion and hatch light are disabled for this scene; the current renderer has a directional light, not yet individually placeable hallway lights. The implementation still contains inherited experimental code and shaders; the standalone [Rendering Sandbox](../rendering-playground/README.md) retains its comparison interface.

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

The tests include inherited rendering and input checks as well as a check that construction walls produce the shadow mesh. They do not establish that future palette or apartment capabilities exist. Browser and GPU testing remain necessary to verify the visual experience.
