# Architectural Atmosphere: Layered Sci-Fi Spaces

**Status:** Visual direction and exploratory conversation, not an approved implementation plan or technical specification.

**Context:** [Procedural Toy Universe](../../README.md) · [Semantic construction and architectural history](../semantic-construction-grammar/README.md) · [Rendering reuse research](../gpu-procedural-reuse/README.md)

## What we are trying to capture

The user is drawn to the grungy, functional science-fiction environments in [Alexandru Trocea's Alien: Isolation environment art](https://alexttt.artstation.com/projects/gZZJe), especially the engineering corridors and the contrast with the more orderly Mother corridors and lobby. The gallery includes recreations of architecture from *Alien*. It is an inspirational reference, not a source of assets or a request to reproduce recognizable designs. Create an original visual language and follow the [asset policy](../../docs/ASSET_POLICY.md).

The desired experience combines the detail and atmosphere of these spaces with a larger, connected place that invites exploration: for example, a residential corridor might lead through a service passage to a maintenance bay. “Open-worldy” is the user's exploratory description, not a decision about map size, seamless streaming, game genre, or technical implementation.

The user particularly likes intricate, graded light and shadows produced by grilles, slats, recesses, and other architectural features. They also noticed that some spaces look clean while others look as though they may once have been clean and then accumulated use and construction. We cannot establish the depicted spaces' actual histories just by looking at them; that contrast is a useful starting point for an original design.

## Components to look for

These categories are a way to discuss and recombine ideas, not a mandatory data model or finalized asset list.

| Category | Examples | Contribution |
| --- | --- | --- |
| Structural shell | Floors, walls, ceilings, repeated ribs, frames, doorways, junctions | Defines spatial volume, proportions, and the rhythm of a place. |
| Architectural finish and depth | Cladding, trim, inset panels, stepped surfaces, recessed door surrounds | Makes the shell feel thick and deliberately composed, even when clean. |
| Built-in services | Integrated fixtures, grilles, vents, service channels, access hatches | Suggests the original design's intended operation and maintenance. |
| Screens and occluders | Gratings, slats, perforated panels, protective cages, railings | Interrupts light and creates fine shadow patterns on surrounding surfaces. |
| Service networks | Pipes, ducts, conduits, cables, brackets, junction boxes | Gives infrastructure a direction, apparent function, and possible connections to other spaces. |
| Lighting assemblies | Recessed strips, caged fixtures, work lights, indicators, housings | Provides visible sources of light with different purposes and histories. |
| Transitions | Stairs, ramps, changes in level or ceiling height, thresholds, alcoves | Breaks repetition and gives light, shadow, and circulation new relationships. |
| Changes and occupation | Patches, replacement panels, cut openings, retrofitted fixtures, tools, storage, labels, wear | Suggests alteration, maintenance, work, and habitation over time. |

Pieces should make sense in relation to each other. A pipe has supports and a plausible route; a hatch needs access; a fixture has a power source; an alteration responds to an existing surface or need. These are design aspirations, not claims that current code simulates them.

## Light is a relationship

One useful thought experiment is **light source → housing or recess → grille, pipe, or railing → receiving surface**. A tight grille over a recessed light might create a regular nearby pattern; changing distances or placing pipes across it changes the pattern. A railing can cast shadows across a lower floor, making a change in height more legible. Removing a cover during maintenance can reveal a different quality of light. These are conceptual examples, not guarantees of a particular renderer or shadow algorithm.

The desired detail comes from actual spatial relationships, not just applying a dark or dirty surface. Light sources, occluders, recesses, and receiving surfaces can be independently meaningful parts of an assembly. Keep the option to use different representations or rendering optimizations open; the [rendering research](../gpu-procedural-reuse/README.md) discusses tradeoffs without choosing a core engine or solution.

## Architecture with a history

Imagine a common corridor evolving through several possible states:

1. **Original:** regular structural bays, aligned cladding, integrated lights, and mostly concealed services.
2. **Retrofitted:** a service run is mounted on brackets, with access panels or an opening added where it enters a wall.
3. **Used and maintained:** a fixture is replaced with a different model, cables are rerouted around an obstacle, and the floor shows wear along a walking route.
4. **Repurposed:** a partition or work area covers part of the old finish, leaving traces of the earlier layout visible elsewhere.

This is an illustrative history, not a required progression. Original infrastructure can itself be exposed, and an old place can be well maintained. Function, age, maintenance, wealth, lighting, and visual density can vary independently. A clean space is not necessarily new, and a busy engineering space is not necessarily neglected.

An unresolved creative question: should the original design always remain partly recognizable, or can layers of later work nearly bury it? Another is how much of this history is player-discoverable and editable versus a visual suggestion.

## A connected place and progressive discovery

The concept can span facility or district, circulation and service networks, rooms and corridors, and smaller assemblies. These are useful scales of thought rather than a required containment tree. A service run might be visible across multiple spaces, potentially giving players something to follow or investigate. Visual variety should coexist with a recognizable shared construction language.

Existing project principles already say that unexplored spaces may remain unresolved until discovered, while committed player-observed geometry and edits persist. Interiors must fit within their fixed hull or structure. How to keep future configurations feasible, connected, and coherent remains open; see [Q-006](../../docs/OPEN_QUESTIONS.md). Do not infer that rooms rearrange themselves after observation, or that a complete open world, infrastructure simulation, or procedural history generator is already implemented.

## Conversation handoff

For future agents: use this as a starting point for collaborative design. Ask what the user finds compelling in a particular reference, distinguish observed features from interpretations, and explore concrete variations and tradeoffs. Do not turn a design conversation into implementation, imports, an engine selection, or a new project decision without authorization. Preserve the user's interest in original, editable components, meaningful layering, detailed shadows, and coherent exploration; do not assume every space should be dark, damaged, horror-themed, or densely cluttered.

This note synthesizes the current conversation and existing project research; it is not a verbatim transcript. Earlier original chats were not located in this session. The semantic-construction notes contain a [discussion chronology](../semantic-construction-grammar/README.md#17-discussion-record--chronology) and the prior rationale for layered buildings, requirements, and retrofits.

## Related experiments and limits

The [Construction Grammar Sandbox](../../sandboxes/modular-apartment-playground/README.md) explores manual wall placement. The [Rendering Sandbox](../../sandboxes/rendering-playground/README.md) explores lighting and rendering on separate reference scenes. Neither currently implements this proposed connected architectural world or the complete layering and history concepts. Consult their READMEs for current capabilities rather than assuming this note describes shipped behavior.
