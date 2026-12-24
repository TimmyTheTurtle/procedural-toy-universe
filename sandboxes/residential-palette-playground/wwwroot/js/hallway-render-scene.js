import { AUTHORED_RENDER_SNAPSHOT } from "./authored-render-snapshot.generated.js";

export const HALLWAY_VERTEX_STRIDE = 8;

const faceDefinitions = [
    { normal: [0, 0, 1], corners: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
    { normal: [0, 0, -1], corners: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] },
    { normal: [1, 0, 0], corners: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]] },
    { normal: [-1, 0, 0], corners: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]] },
    { normal: [0, 1, 0], corners: [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]] },
    { normal: [0, -1, 0], corners: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, 1, 1]] },
];
const triangleCorners = [0, 1, 2, 0, 2, 3];

function appendTransformedDefinition(target, definition, translation) {
    const source = definition.vertices;
    for (let offset = 0; offset < source.length; offset += definition.vertexStride) {
        target.push(
            source[offset] + translation[0],
            source[offset + 1] + translation[1],
            source[offset + 2] + translation[2],
            source[offset + 3],
            source[offset + 4],
            source[offset + 5],
            source[offset + 6],
            0,
        );
    }
}

function appendBox(target, center, size, material) {
    for (const face of faceDefinitions) {
        for (const cornerIndex of triangleCorners) {
            const corner = face.corners[cornerIndex];
            target.push(
                center[0] + corner[0] * size[0] / 2,
                center[1] + corner[1] * size[1] / 2,
                center[2] + corner[2] * size[2] / 2,
                ...face.normal,
                material,
                0,
            );
        }
    }
}

function materialIndex(name) {
    const index = AUTHORED_RENDER_SNAPSHOT.materials.findIndex((material) => material.name === name);
    if (index < 0) {
        throw new Error(`Required authored material is missing from the issue #24 snapshot: ${name}.`);
    }
    return index;
}

function computeBounds(vertices) {
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let offset = 0; offset < vertices.length; offset += HALLWAY_VERTEX_STRIDE) {
        for (let axis = 0; axis < 3; axis += 1) {
            min[axis] = Math.min(min[axis], vertices[offset + axis]);
            max[axis] = Math.max(max[axis], vertices[offset + axis]);
        }
    }
    return { min, max };
}

export function createHallwayRenderScene(options = {}) {
    const {
        localLightEnabled = [true, true],
        localLightOffset = 0,
        occluderEnabled = true,
        occluderOffset = 0,
    } = options;
    if (!Array.isArray(localLightEnabled) || localLightEnabled.length !== 2 ||
        !localLightEnabled.every((value) => typeof value === "boolean") ||
        ![localLightOffset, occluderOffset].every(Number.isFinite)) {
        throw new TypeError("Invalid hallway diagnostic controls.");
    }
    if (typeof occluderEnabled !== "boolean") {
        throw new TypeError("Occluder enabled must be a boolean.");
    }

    const snapshot = AUTHORED_RENDER_SNAPSHOT;
    const wall = snapshot.definitions.wall;
    const luminaire = snapshot.definitions.luminaire;
    const vertices = [];
    const wallX = [-0.95, 0.95];
    const instances = [];

    for (const [index, x] of wallX.entries()) {
        appendTransformedDefinition(vertices, wall, [x, 0, -0.2]);
        appendTransformedDefinition(vertices, luminaire, [x, 1.82, 0.1]);
        instances.push({
            id: `authored-wall-${index}`,
            sourceRoot: wall.root,
            translation: [x, 0, -0.2],
        });
        instances.push({
            id: `authored-luminaire-${index}`,
            sourceRoot: luminaire.root,
            translation: [x, 1.82, 0.1],
        });
    }

    if (occluderEnabled) {
        appendBox(
            vertices,
            [-0.95 + occluderOffset, 1.38, 0.21],
            [0.16, 0.34, 0.025],
            materialIndex("Graphite blue | structural powder coat"),
        );
        instances.push({
            id: "temporary-occluder",
            sourceRoot: "issue-24-provisional-box",
            translation: [-0.95 + occluderOffset, 1.38, 0.21],
        });
    }

    const renderVertices = new Float32Array(vertices);
    const lights = [
        {
            id: "authored-luminaire-0",
            position: [-0.95 + localLightOffset, 1.78, 0.29],
            target: [-0.95 + localLightOffset * 0.25, 0.72, -0.015],
            enabled: localLightEnabled[0],
            intensity: 2.2,
        },
        {
            id: "authored-luminaire-1",
            position: [0.95, 1.78, 0.29],
            target: [0.95, 0.72, -0.015],
            enabled: localLightEnabled[1],
            intensity: 2.2,
        },
    ];

    return {
        hallway: true,
        source: snapshot.source,
        sourceObjects: {
            wall: wall.sourceObjects,
            luminaire: luminaire.sourceObjects,
        },
        materials: snapshot.materials,
        instances,
        vertices: renderVertices,
        lights,
        bounds: computeBounds(renderVertices),
        geometryRevision: `occluder:${occluderEnabled}:${occluderOffset.toFixed(3)}`,
        boxes: instances.map((instance) => ({ id: instance.id, material: 0 })),
        diagnostic: true,
    };
}
