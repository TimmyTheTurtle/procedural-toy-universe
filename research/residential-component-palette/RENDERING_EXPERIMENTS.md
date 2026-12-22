# Rendering experiments backlog — residential component palette

**Status:** deferred, separate from Blender production, handoff and merge. Do not start these experiments just because the authoring file is merged. The owner asked to preserve this list for future rendering research. No technique selected and no code changed.

Read the existing [GPU procedural reuse research](../gpu-procedural-reuse/README.md), [Rendering Sandbox](../../sandboxes/rendering-playground/README.md), [component format](FORMAT.md), and D-014–D-016 and D-020 in the [decision ledger](../../docs/DECISIONS.md).

## R-01 — Mix triangle geometry and bounded analytic/ray-marched repeated details

**Question:** Can a detailed repeated grille attached to a sculpted or modeled triangle-mesh surface be depicted by a shader using perspective-correct rays, rather than modeling or processing every repeated detail as triangles, while remaining part of the same visible scene? How much GPU work is saved, and what is lost?

- Use the actual authored detachable louver or angled luminaire as the controlled fixture. Preserve its model, individual parts, local shape definitions, repeat pitch/count, mesh and mount transform.
- Baseline: render the authored or mathematically reconstructed slats as real triangle surfaces on a triangle wall. Compare to bounded analytic shapes with repeat-domain folding, plus an optional depth/parallax material baseline. A flat per-fragment grille is a useful control, not equivalent geometry.
- Transform the viewing ray into the fixture's local domain and intersect explicit bounds first, compute finite repeated cells, and clip to the real opening/housing. Do not use infinite repetition or an unbounded field. Compare accurate near/far intersection, apparent perspective, silhouette, bevel/depth, normals, and grazing angles; handle negative modulo and cell boundaries and nonuniform transforms conservatively. Exact analytic intersections may be preferable to iterative marching for simple repeated boxes; benchmark rather than mandate.
- Compose with triangle scene depth in a common projection and depth convention so nearer geometry can block repeated details and repeated details can occlude farther geometry. Test a triangle crossing the grille domain, grazing view, overlapping fixture, near plane, miss rays, and foreground obstruction. If using a proxy volume/quad, it is a carrier, not physical collision geometry. Discard misses; write valid hit depth or use a verified explicit compositing arrangement. Do not fake depth via an unoccluded transparent overlay.
- Shadow/lighting parity: compare physical slat occlusion against triangle shadow maps and the existing analytic point-source slat-shadow approximation in the Residential Palette Playground. Validate receiving surfaces, light blocking and cast shadows from other parts, movement, off-axis illumination, emissive material versus real illumination and transparency caveats. Existing direction-light shadows and SDF AO in the Rendering Sandbox are separate aspects; keep settings matched.
- Preserve logical per-blade identity/removal exceptions in the definition even if rendering uses a single folded function. Semantics, hit-testing/collision/editing identity, and physical bounds must not be implicitly defined by the chosen approximation.
- Record correctness and speed against the same camera, geometry, view size, lighting, resolution/quality settings, sample sequence and scene. Reuse existing matched comparison discipline (warmups, repeated measurements, GPU queue-completion timing with limitations; GPU timestamps if supported and justified). Exercise near/mid/far, different repeat counts and screen coverage, static and moving lights, and memory/cost. Distinguish CPU overhead, GPU work, latency, frame rate and image quality. Domain folding is definition reuse; it does not magically reuse already computed GPU appearance.

## R-02 — Validate pristine residential louver lighting

The design reference calls for warm downward-angled lighting and crisp striped light on walls/floor. The final Blender review had warm, broad shadows rather than the reference's crisp stripe projection. The actual six-blade angled fixture has area lights and diffuser; physical optics and rendering behavior are not yet verified. Compare source size, emitter-to-grille distance, blade thickness/pitch, aperture, light occlusion, ray/shadow samples, softness and surface reflectance. Keep geometry fixed for renderer comparisons; do not cosmetically paint stripes into the material and call them cast shadows. A point-source approximation can be a separate baseline; test wall occluders as well as the fixture. Scope optical changes to the light asset only with approval.

## R-03 — Explore repeated-detail render-result reuse

Follow existing GPU-reuse notes: compare instanced geometry, finite repetition, cached material/normal/depth tiles, impostors, aggregate LOD and analytic intersections only as needed. The question is reuse of prior GPU computation versus merely sharing definitions or draw submissions, especially at fixed screen coverage as repetition count grows. Evaluate perspective/depth, silhouette, lighting variation, editing exceptions, memory, cache invalidation and actual cost. No final rendering or storage method selected.

## R-04 — Shape-recipe fidelity, not renderer selection

For the first neutral component adapter, independently compare source mesh, generated mesh and mathematical surface for a cuboid, true recessed/ring profile, dual-void floor extrusion, and mitered portal profile. Validate real voids, face normals, modifier/curve handling, local coordinates, width/length variants and transforms. Test unsupported-shape fallback and collision separately. Keep the editable original and data-driven shape definition in every case. This experiment is a prerequisite to reliable runtime consumption, not permission to rewrite the construction toolkit.

## Completion evidence for a future experiment

A separate scoped PR/increment, reproducible inputs, source/recipe version, exact tested paths and settings, numerical and visual outputs, correctness tests, performance results with caveats, comparison of remaining tradeoffs, and an explicit recommendation or unresolved question. Do not make this a mandatory prerequisite for merging the Blender authoring research.
