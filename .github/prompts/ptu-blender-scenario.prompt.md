---
name: ptu-blender-scenario
description: Work on an editable PTU Blender component or assembly using the shared authoring skill and Blender MCP.
agent: agent
argument-hint: Component, scene, or design change to work on
---

# Procedural Toy Universe — Blender authoring scenario

Use the [PTU Blender authoring skill](../skills/ptu-blender-authoring/SKILL.md) as the mandatory workflow and design rules for this task. Read it in full; do not rely on a previously cached version. Use the user's requested component, assembly, or change as the scope.

1. Verify the repository/worktree, relevant documentation, Blender MCP connection and active source file. If the Blender MCP is unavailable or the active source is wrong, explain the blocker instead of creating an unrelated scene.
2. State known facts and questions upfront. Work autonomously on reversible, supported decisions; ask only for a material design ambiguity, missing permission, or required user action.
3. Inspect current geometry and metadata before changing them. Preserve original editable geometry and independent shapes/transforms, including existing IDs and hierarchy. Leave unspecified physical functions undefined; identify concept-only and unsupported geometry honestly.
4. Apply only the requested authoring, modeling, metadata or rendering change. Verify geometry and recipes, and confirm source save status according to the skill. Do not implement the deferred runtime integration or hybrid-rendering experiments.
5. Return a concise engineering progress report with the actual file path, changes, verification, uncertainty, unresolved decisions and any next action for the user.

Continue until the requested authoring work is complete or a genuine blocker prevents further safe progress. Do not automatically commit, push, export or change the running application.
