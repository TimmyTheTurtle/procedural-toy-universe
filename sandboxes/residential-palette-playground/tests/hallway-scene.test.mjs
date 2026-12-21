import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createHallwayScene, moveHallwayCamera } from "../wwwroot/js/hallway-scene.js";
import { getCameraFrame } from "../wwwroot/js/scene-model.js";

test("corridor provides varied bays, ribs, floor, lights and closed doors", () => {
    const scene = createHallwayScene();
    assert.equal(new Set(scene.map(part => part.id)).size, scene.length);
    for (const prefix of ["rib-left-", "floor-", "ceiling-", "door-", "light-strip-", "vent-", "access-"]) assert.ok(scene.some(part => part.id.startsWith(prefix)), prefix);
    for (const part of scene) assert.ok(part.size.every(v => Number.isFinite(v) && v > 0));
});

test("first-person movement respects corridor boundaries and eye height", () => {
    const camera = { target: [0, 1.65, 5.3], yaw: 0, pitch: 0, distance: 6, firstPerson: true };
    assert.deepEqual(getCameraFrame(camera).eye, [0, 1.65, 5.3]);
    moveHallwayCamera(camera, 1, 0);
    assert.ok(camera.target[2] < 5.3);
    for (let i = 0; i < 100; i++) moveHallwayCamera(camera, 1, 1);
    assert.equal(camera.target[0], 1.18);
    assert.equal(camera.target[2], -5.65);
    assert.equal(camera.target[1], 1.65);
});
