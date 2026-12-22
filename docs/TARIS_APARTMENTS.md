# Taris Apartments — initiative context

Taris Apartments is a cross-disciplinary residential hallway experiment. Taris from *Knights of the Old Republic* is a reference for discussion and research, not permission to copy franchise assets or a requirement to reproduce a location. Follow the [asset policy](ASSET_POLICY.md) and develop an original design language.

The near-term intent is a new interactive playground in which someone can explore a hallway assembled from the existing Blender-authored kit. The user believes the kit may already contain the necessary parts; verify that against actual saved source and report gaps. How much interaction beyond walking and inspection is wanted remains open. Apartments beyond the hallway are a possible later direction, not an initial completion requirement.

The user chose the Rendering Sandbox's **Matching triangles + shadow maps** WebGPU mode as the visual and technical starting point for this playground. It is a sandbox-specific choice, not a core engine decision. Preserve the visual characteristics the user values while adapting the reference-scene-specific renderer; see the [Rendering Sandbox](../sandboxes/rendering-playground/README.md). Its optional SDF ambient occlusion describes the original reference scene and must not be assumed correct for authored hallway geometry.

The user wants game assets compiled **inside the running playground when needed**. The Blender file remains editable source; an extraction or delivery step may supply descriptions to the playground, but a browser cannot be assumed to read a `.blend` directly. Preserve native source and independent mathematical shape descriptions under [D-021](DECISIONS.md#d-021--preserve-native-geometry-and-mathematical-shape-recipes-for-blender-authored-components). Runtime compilation, refresh, caching, fallback, asset format, and Blender integration details are research questions, not established implementations.

## Start here

- [Repository instructions](../AGENTS.md) and [Copilot instructions](../.github/copilot-instructions.md).
- [Residential palette and editable Blender source](../research/residential-component-palette/README.md), its [handoff](../research/residential-component-palette/HANDOFF.md), and [working format](../research/residential-component-palette/FORMAT.md).
- [Residential Palette Playground](../sandboxes/residential-palette-playground/README.md): an existing independent experiment, not a completed Blender integration.
- [Architectural atmosphere](../research/architectural-atmosphere/README.md), [semantic construction research](../research/semantic-construction-grammar/README.md), and [open questions](OPEN_QUESTIONS.md).
- [Taris Apartments GitHub Project](https://github.com/users/TimmyTheTurtle/projects/14): initiative tracking; the same issues can also appear on the capability projects.

## Working on issues

Read the assigned issue and parent for the intended outcome, acceptance checks, explicit boundaries, and project links. Several tracks can be investigated independently with small, clearly identified stand-ins; do not claim they are integrated. Integration depends on their actual results. Coordinate shared interfaces and overlapping changes before combining parallel implementations. Do not infer authorization to choose the core engine, add third-party dependencies, import external assets, merge, publish, or modify other agents' work. Follow the repository instructions for planning and approval, and report tests, visual checks, and limitations honestly.
