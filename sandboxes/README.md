# Browser Sandbox Interaction Baseline

Use this baseline when adding touch input to the browser-based sandboxes. Apply gestures only over the interactive viewport, preserve each sandbox's existing tap/click behavior, and keep desktop controls working.

## Touch gestures

- **One finger:** tap retains the viewport's existing action; dragging orbits the view around the scene target with a viewport-centered virtual trackball. Map the trackball response to the camera's supported yaw and pitch; do not introduce roll unless the sandbox already supports it.
- **Two fingers:** move the gesture centroid to pan freely along both screen-space camera axes while changing finger separation to zoom, applying both changes in the same gesture. Respect the camera's existing zoom limits.
- Use Pointer Events, capture active pointers, and handle cancellation so interrupted gestures cannot leave input state stuck.
- Set `touch-action: none` on the interactive canvas, not on the whole page, so browser gestures are suppressed only where the sandbox handles them.

## Desktop input

Keep established mouse and keyboard behavior. In the current construction workbenches, left-drag orbits, right-drag or Shift-drag pans, the wheel zooms, and double-click resets the camera.

## Verification

Add focused coverage for one-finger orbit and tap behavior, simultaneous two-finger pan/zoom, and pointer cancellation when changing this interaction. Test on a touch-capable browser as well as running the sandbox's automated tests.
