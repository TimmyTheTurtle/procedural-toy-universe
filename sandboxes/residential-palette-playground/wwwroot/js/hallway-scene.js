// A provisional, bounded residential corridor. Units are approximately metres.
export function createHallwayScene() {
    const boxes = [];
    const add = (id, center, size, material, extra = {}) => boxes.push({ id, center, size, material, color: [1, 1, 1], ...extra });
    // Six two-metre bays along Z; walls remain physical backing behind doors.
    for (let i = 0; i < 6; i++) {
        const z = 5 - 2 * i;
        add(`floor-${i}`, [0, -0.06, z], [3.2, 0.12, 1.98], 7);
        add(`floor-inset-${i}`, [0, 0.006, z], [2.8, 0.012, 1.7], 2);
        add(`ceiling-${i}`, [0, 2.94, z], [3.2, 0.12, 2], 7);
        for (const side of [-1, 1]) {
            const x = side * 1.55;
            add(`wall-${side}-${i}`, [x, 1.47, z], [0.1, 2.94, 2], 7);
            add(`base-${side}-${i}`, [side * 1.48, 0.15, z], [0.08, 0.3, 2], 1);
            add(`stripe-${side}-${i}`, [side * 1.48, 0.58, z], [0.025, 0.065, 2], 9);
            // The alternating door bays are closed placeholders, not openings.
            if ((side === -1 && [1, 4].includes(i)) || (side === 1 && [2, 5].includes(i))) {
                add(`door-frame-${side}-${i}`, [side * 1.46, 1.13, z], [0.09, 2.24, 1.13], 1);
                add(`door-${side}-${i}`, [side * 1.40, 1.12, z], [0.05, 2.1, 0.96], 2);
                add(`door-handle-${side}-${i}`, [side * 1.365, 1.0, z + 0.32], [0.025, 0.2, 0.055], 9);
            } else {
                add(`panel-top-${side}-${i}`, [side * 1.48, 2.04, z], [0.025, 0.035, 1.6], 2);
                add(`panel-bottom-${side}-${i}`, [side * 1.48, 0.82, z], [0.025, 0.035, 1.6], 2);
                if ((i + (side + 1) / 2) % 3 === 0) {
                    add(`vent-${side}-${i}`, [side * 1.45, 0.25, z], [0.04, 0.18, 0.7], 1);
                    for (let s = 0; s < 3; s++) add(`vent-slat-${side}-${i}-${s}`, [side * 1.42, 0.20 + s * 0.05, z], [0.025, 0.015, 0.58], 2);
                }
                if (i % 3 === 1) {
                    add(`access-${side}-${i}`, [side * 1.44, 1.25, z + 0.25], [0.06, 0.55, 0.45], 2);
                    add(`access-cover-${side}-${i}`, [side * 1.40, 1.25, z + 0.25], [0.025, 0.47, 0.37], 7);
                }
            }
            add(`light-housing-${side}-${i}`, [side * 1.15, 2.72, z], [0.29, 0.13, 1.25], 1);
            add(`light-strip-${side}-${i}`, [side * 1.15, 2.64, z], [0.23, 0.025, 1.1], 10);
            for (let s = 0; s < 6; s++) add(`light-slat-${side}-${i}-${s}`, [side * 1.15, 2.62, z - 0.5 + s * 0.2], [0.3, 0.025, 0.035], 1);
        }
    }
    for (let i = 0; i <= 6; i++) {
        const z = 6 - 2 * i;
        add(`rib-left-${i}`, [-1.44, 1.35, z], [0.18, 2.7, 0.14], 1);
        add(`rib-right-${i}`, [1.44, 1.35, z], [0.18, 2.7, 0.14], 1);
        add(`rib-top-${i}`, [0, 2.78, z], [2.9, 0.16, 0.14], 1);
    }
    add("end-wall", [0, 1.47, -6.06], [3.2, 2.94, 0.12], 7);
    return boxes;
}

export function moveHallwayCamera(camera, forward, sideways, distance = 0.25) {
    const x = (-Math.sin(camera.yaw) * forward + Math.cos(camera.yaw) * sideways) * distance;
    const z = (-Math.cos(camera.yaw) * forward - Math.sin(camera.yaw) * sideways) * distance;
    camera.target[0] = Math.max(-1.18, Math.min(1.18, camera.target[0] + x));
    camera.target[2] = Math.max(-5.65, Math.min(5.65, camera.target[2] + z));
}
