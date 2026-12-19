// Concept-scale dimensions: an inspection model, not a finalized component standard.
const parts = [
    { id: "backing", center: [0, 1.2, -0.15], size: [1.8, 2.4, 0.12], material: 1, offset: [0, 0, -0.75] },
    { id: "left-frame", center: [-0.95, 1.2, 0], size: [0.1, 2.4, 0.42], material: 1, offset: [-0.28, 0, -0.35] },
    { id: "right-frame", center: [0.95, 1.2, 0], size: [0.1, 2.4, 0.42], material: 1, offset: [0.28, 0, -0.35] },
    { id: "top-frame", center: [0, 2.35, 0], size: [1.8, 0.1, 0.42], material: 1, offset: [0, 0.18, -0.35] },
    { id: "service-blue", center: [-0.35, 1.2, -0.025], size: [0.07, 2.1, 0.07], material: 8, offset: [-0.18, 0, 0] },
    { id: "service-ochre", center: [-0.18, 1.2, -0.025], size: [0.07, 2.1, 0.07], material: 9, offset: [0.06, 0, 0] },
    { id: "facade-main", center: [0, 1.35, 0.2], size: [1.78, 1.95, 0.09], material: 7, offset: [0, 0, 0.75] },
    { id: "facade-base", center: [0, 0.17, 0.2], size: [1.78, 0.3, 0.09], material: 1, offset: [0, -0.12, 0.75] },
    { id: "accent-strip", center: [0, 0.55, 0.251], size: [1.78, 0.065, 0.014], material: 9, offset: [0, 0, 0.9] },
];

export function createWallAssembly(exploded = false, options = {}) {
    if (typeof exploded !== "boolean") throw new TypeError("Exploded must be a boolean.");
    const { light = true, services = true, accent = true } = options;
    if (![light, services, accent].every(value => typeof value === "boolean")) throw new TypeError("Component options must be booleans.");
    const optionalLight = [
        { id: "light-housing", center: [0, 2.24, 0.36], size: [1.62, 0.26, 0.25], rotationXDegrees: -30, material: 1, offset: [0, 0.34, 0.8] },
        { id: "light-diffuser", center: [0, 2.22, 0.51], size: [1.42, 0.15, 0.035], rotationXDegrees: -30, material: 10, offset: [0, 0.39, 0.92] },
        ...Array.from({ length: 7 }, (_, i) => ({ id: `light-slat-${i}`, center: [(i - 3) * 0.2, 2.21, 0.54], size: [0.045, 0.19, 0.045], rotationXDegrees: -30, material: 1, offset: [0, 0.43, 1.02] })),
    ];
    const selected = [...parts.filter(part => (services || !part.id.startsWith("service-")) && (accent || part.id !== "accent-strip")), ...(light ? optionalLight : [])];
    return selected.map(({ offset, ...part }) => ({ ...part,
        center: part.center.map((value, i) => value + (exploded ? offset[i] : 0)),
        size: [...part.size], color: [1, 1, 1],
    }));
}
