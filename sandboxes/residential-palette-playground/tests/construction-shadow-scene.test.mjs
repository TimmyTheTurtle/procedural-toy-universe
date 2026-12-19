import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createConstructionShadowVertices } from "../wwwroot/js/webgpu-renderer.js";

test("shadow mesh comes from construction walls, not the grid or a fixed demo", () => {
    const wall = { id: "wall-1", center: [5, 1.2, 3], size: [2, 2.4, 0.14], color: [1, 1, 1] };
    const grid = { id: "grid-x-0", center: [0, 0, 0], size: [20, 0.1, 0.1], color: [1, 1, 1] };
    const vertices = createConstructionShadowVertices({ boxes: [wall, grid] });
    assert.equal(vertices.length, 36 * 8);
    const xs = Array.from(vertices).filter((_, index) => index % 8 === 0);
    assert.equal(Math.min(...xs), 4);
    assert.equal(Math.max(...xs), 6);
    assert.equal(createConstructionShadowVertices({ boxes: [grid] }).length, 0);
});
