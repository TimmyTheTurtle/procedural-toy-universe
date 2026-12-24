import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { validateHallwayRenderSceneData } from "../wwwroot/js/webgpu-renderer.js";
import { createHallwayRenderScene } from "../wwwroot/js/hallway-render-scene.js";

const hallwayShader = readFileSync(
    new URL("../wwwroot/shaders/hallway-triangle-shadow.wgsl", import.meta.url),
    "utf8",
);

test("hallway shader is standalone and consumes portable materials plus two local maps", () => {
    assert.match(hallwayShader, /@group\(1\) @binding\(2\) var localDepth0/);
    assert.match(hallwayShader, /@group\(1\) @binding\(3\) var localDepth1/);
    assert.match(hallwayShader, /var<storage, read> materials: array<PortableMaterial>/);
    assert.match(hallwayShader, /localPositions: array<vec4<f32>, 2>/);
    assert.match(hallwayShader, /for \(var index = 0u; index < 2u; index \+= 1u\)/);
    assert.doesNotMatch(hallwayShader, /sceneDistance|sceneSurface|ambientOcclusion|raymarch|hatchSettings/);
});

test("hallway shader preserves filtered depth bias and minimum shadow visibility", () => {
    assert.match(hallwayShader, /const minimumShadowVisibility = 0\.18/);
    assert.match(hallwayShader, /projected\.z - 0\.0003/);
    assert.match(hallwayShader, /for \(var y = -1; y <= 1; y \+= 1\)/);
    assert.match(hallwayShader, /return mix\(minimumShadowVisibility, 1\.0, visibility \/ 9\.0\)/);
});

test("hallway renderer rejects invalid material and light data explicitly", () => {
    const scene = createHallwayRenderScene();
    assert.doesNotThrow(() => validateHallwayRenderSceneData(scene));
    const invalidMaterial = { ...scene, vertices: new Float32Array(scene.vertices) };
    invalidMaterial.vertices[6] = scene.materials.length;
    assert.throws(() => validateHallwayRenderSceneData(invalidMaterial), /unknown material/);
    const invalidLight = { ...scene, lights: scene.lights.map((light) => ({ ...light })) };
    invalidLight.lights[0].intensity = 0;
    assert.throws(() => validateHallwayRenderSceneData(invalidLight), /Hallway light/);
});
