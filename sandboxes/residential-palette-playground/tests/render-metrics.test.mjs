import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createFrameCadence, createMetricsOverlay } from "../wwwroot/js/render-metrics.js";

test("cadence uses submitted-frame intervals and restarts after idle", () => {
    const cadence = createFrameCadence();
    assert.equal(cadence.record(0), null);
    assert.equal(cadence.record(20), 50);
    assert.equal(cadence.record(40), 50);
    assert.equal(cadence.record(1000), null);
    assert.equal(cadence.record(1020), 50);
    cadence.reset();
    assert.equal(cadence.record(1040), null);
});

test("overlay updates geometry counts without waiting for a cadence interval", () => {
    const element = { textContent: "" };
    const overlay = createMetricsOverlay(element);
    overlay.record({ timestamp: 0, parts: 2, triangles: 24, width: 800, height: 600 });
    overlay.record({ timestamp: 20, parts: 3, triangles: 36, width: 800, height: 600 });
    assert.match(element.textContent, /FPS: 50\.0.*3 shapes.*36 triangles.*800 × 600/);
    overlay.dispose();
});
