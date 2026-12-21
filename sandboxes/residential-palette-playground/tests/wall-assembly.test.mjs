import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createWallAssembly } from "../wwwroot/js/wall-assembly.js";
import { createConstructionShadowVertices } from "../wwwroot/js/webgpu-renderer.js";

test("exploding separates the same parts and reassembling restores their geometry", () => {
    const assembled = createWallAssembly();
    const exploded = createWallAssembly(true);
    assert.deepEqual(exploded.map(p => p.id), assembled.map(p => p.id));
    assert.notDeepEqual(exploded.find(p => p.id === "facade-main").center, assembled.find(p => p.id === "facade-main").center);
    assert.deepEqual(createWallAssembly(false), assembled);
    assert.equal(createConstructionShadowVertices({ boxes: assembled }).length, assembled.length * 36 * 8);
    assert.throws(() => createWallAssembly("yes"), TypeError);
});

test("wall detail choices combine and retain stable parts in exploded view", () => {
    const options = { trim: true, vent: true, access: true, indicator: true, conduit: true };
    const assembled = createWallAssembly(false, options);
    const exploded = createWallAssembly(true, options);
    for (const id of ["trim-left", "vent-frame", "access-cover", "indicator-housing", "conduit-vertical"]) {
        assert.ok(assembled.some(part => part.id === id), id);
        assert.ok(exploded.some(part => part.id === id), id);
    }
    assert.equal(new Set(assembled.map(part => part.id)).size, assembled.length);
    for (const option of Object.keys(options)) {
        assert.ok(createWallAssembly(false, { ...options, [option]: false }).length < assembled.length);
    }
});

test("optional components can be selected without changing the underlying wall", () => {
    const all = createWallAssembly(false);
    const plain = createWallAssembly(false, { light: false, services: false, accent: false });
    assert.ok(all.some(p => p.id === "light-housing" && p.rotationXDegrees));
    assert.ok(!plain.some(p => p.id.startsWith("light-") || p.id.startsWith("service-") || p.id === "accent-strip"));
    assert.deepEqual(plain.find(p => p.id === "backing"), all.find(p => p.id === "backing"));
    assert.throws(() => createWallAssembly(false, { light: "yes" }), TypeError);
});
