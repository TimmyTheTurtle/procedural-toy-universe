// A frame cadence is a measure of actual submitted frames, not GPU execution time.
export function createFrameCadence() {
    let last, start, intervals = 0;
    return {
        record(timestamp) {
            if (!Number.isFinite(timestamp)) return null;
            if (last === undefined || timestamp - last > 500 || timestamp < last) {
                start = timestamp; intervals = 0;
            } else intervals++;
            last = timestamp;
            return intervals > 0 && timestamp > start ? intervals * 1000 / (timestamp - start) : null;
        },
        reset() { last = undefined; start = undefined; intervals = 0; },
    };
}

export function createMetricsOverlay(element) {
    const cadence = createFrameCadence();
    let idleTimer, lastUpdate = -Infinity, latest;
    function display(fps) {
        if (!latest) return;
        element.textContent = `Triangles + shadow maps · ${fps === null ? "FPS: idle / measuring" : `FPS: ${fps.toFixed(1)} (frame cadence)`} · ${latest.parts} shapes · ${latest.triangles} triangles · ${latest.width} × ${latest.height} px`;
    }
    return {
        record(frame) {
            const changed = !latest || ["parts", "triangles", "width", "height"].some(key => latest[key] !== frame[key]);
            latest = frame;
            const fps = cadence.record(frame.timestamp);
            if (changed || fps === null || frame.timestamp - lastUpdate >= 250) { display(fps); lastUpdate = frame.timestamp; }
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => { cadence.reset(); display(null); }, 750);
        },
        dispose() { clearTimeout(idleTimer); },
    };
}
