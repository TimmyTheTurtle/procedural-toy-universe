import assert from "node:assert/strict";
import test from "node:test";
import { createHallwayRenderScene, HALLWAY_VERTEX_STRIDE } from "../wwwroot/js/hallway-render-scene.js";

test("issue 24 scene uses one authored fixture definition twice with portable materials", () => {
    const scene = createHallwayRenderScene();
    assert.equal(scene.source.sha256, "2f08082520559fdff71eea12f11ea4ee815a29a1b559bb5ef107fbfd1196b5c7");
    assert.equal(scene.materials.length, 4);
    assert.equal(scene.lights.length, 2);
    assert.equal(scene.instances.filter(({ id }) => id.startsWith("authored-luminaire-")).length, 2);
    assert.equal(scene.instances.filter(({ id }) => id === "temporary-occluder").length, 1);
    assert.equal(scene.vertices.length % HALLWAY_VERTEX_STRIDE, 0);
    assert.ok(scene.vertices.every(Number.isFinite));
    assert.deepEqual(
        scene.instances.filter(({ id }) => id.startsWith("authored-luminaire-"))
            .map(({ sourceRoot }) => sourceRoot),
        [
            "luminaire-angled-louver-01 | assembly root",
            "luminaire-angled-louver-01 | assembly root",
        ],
    );
    for (const material of scene.materials) {
        assert.equal(material.baseColor.length, 4);
        assert.equal(material.emission.length, 3);
        assert.ok(Number.isFinite(material.metallic));
        assert.ok(Number.isFinite(material.roughness));
        assert.ok(Number.isFinite(material.emissionStrength));
    }
    assert.ok(scene.bounds.min.every(Number.isFinite));
    assert.ok(scene.bounds.max.every(Number.isFinite));
});

test("light motion reuses geometry while occluder changes invalidate it", () => {
    const initial = createHallwayRenderScene();
    const movedLight = createHallwayRenderScene({ localLightOffset: 0.3 });
    const movedOccluder = createHallwayRenderScene({ occluderOffset: 0.2 });
    assert.equal(initial.geometryRevision, movedLight.geometryRevision);
    assert.notEqual(initial.geometryRevision, movedOccluder.geometryRevision);
    assert.notDeepEqual(initial.lights[0].position, movedLight.lights[0].position);
    assert.deepEqual(initial.lights[1].position, movedLight.lights[1].position);
});

test("hallway diagnostics reject invalid controls and can omit the provisional occluder", () => {
    assert.throws(() => createHallwayRenderScene({ localLightEnabled: [true] }), TypeError);
    assert.throws(() => createHallwayRenderScene({ localLightEnabled: [true, 1] }), TypeError);
    assert.throws(() => createHallwayRenderScene({ localLightOffset: "left" }), TypeError);
    assert.throws(() => createHallwayRenderScene({ occluderEnabled: "yes" }), TypeError);
    const withOccluder = createHallwayRenderScene();
    const scene = createHallwayRenderScene({ occluderEnabled: false });
    assert.equal(scene.instances.some(({ id }) => id === "temporary-occluder"), false);
    assert.equal(withOccluder.vertices.length - scene.vertices.length, 36 * HALLWAY_VERTEX_STRIDE);
});
