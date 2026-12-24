struct CameraUniforms {
    viewProjection: mat4x4<f32>,
    eye: vec4<f32>,
    viewport: vec4<f32>,
    mainLightDirection: vec4<f32>,
    controls: vec4<f32>,
};

struct ShadowSettings {
    mainMatrix: mat4x4<f32>,
    localMatrix0: mat4x4<f32>,
    localMatrix1: mat4x4<f32>,
    localPositions: array<vec4<f32>, 2>,
    resolution: vec4<f32>,
    lightState: vec4<f32>,
};

struct PortableMaterial {
    baseColor: vec4<f32>,
    properties: vec4<f32>,
    emission: vec4<f32>,
};

struct MeshOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) world: vec3<f32>,
    @location(1) normal: vec3<f32>,
    @location(2) @interpolate(flat) material: u32,
};

@group(0) @binding(0) var<uniform> camera: CameraUniforms;
@group(1) @binding(0) var<uniform> shadowSettings: ShadowSettings;
@group(1) @binding(1) var mainDepth: texture_depth_2d;
@group(1) @binding(2) var localDepth0: texture_depth_2d;
@group(1) @binding(3) var localDepth1: texture_depth_2d;
@group(1) @binding(4) var depthSampler: sampler_comparison;
@group(1) @binding(5) var<storage, read> materials: array<PortableMaterial>;

const minimumShadowVisibility = 0.18;

fn sampleDepth(index: u32, uv: vec2<f32>, depth: f32) -> f32 {
    if index == 0u {
        return textureSampleCompareLevel(mainDepth, depthSampler, uv, depth);
    }
    if index == 1u {
        return textureSampleCompareLevel(localDepth0, depthSampler, uv, depth);
    }
    return textureSampleCompareLevel(localDepth1, depthSampler, uv, depth);
}

fn shadowMatrix(index: u32) -> mat4x4<f32> {
    if index == 0u {
        return shadowSettings.mainMatrix;
    }
    if index == 1u {
        return shadowSettings.localMatrix0;
    }
    return shadowSettings.localMatrix1;
}

fn mappedVisibility(point: vec3<f32>, index: u32) -> f32 {
    let clip = shadowMatrix(index) * vec4<f32>(point, 1.0);
    let projected = clip.xyz / clip.w;
    let uv = vec2<f32>(projected.x * 0.5 + 0.5, 0.5 - projected.y * 0.5);
    if clip.w <= 0.0 || projected.z < 0.0 || projected.z > 1.0 ||
        any(uv < vec2<f32>(0.0)) || any(uv > vec2<f32>(1.0)) {
        return 1.0;
    }
    let radius = min(camera.controls.x * 16.0, 4.0);
    var visibility = 0.0;
    for (var y = -1; y <= 1; y += 1) {
        for (var x = -1; x <= 1; x += 1) {
            let sampleUv = uv + vec2<f32>(f32(x), f32(y)) *
                radius / shadowSettings.resolution.x;
            visibility += sampleDepth(index, sampleUv, projected.z - 0.0003);
        }
    }
    return mix(minimumShadowVisibility, 1.0, visibility / 9.0);
}

fn localLightEnabled(index: u32) -> bool {
    if index == 0u {
        return shadowSettings.lightState.y > 0.5;
    }
    return shadowSettings.lightState.z > 0.5;
}

@vertex
fn hallwayVertexMain(
    @location(0) position: vec3<f32>,
    @location(1) normal: vec3<f32>,
    @location(2) material: f32,
    @location(3) _unused: f32,
) -> MeshOutput {
    var output: MeshOutput;
    output.position = camera.viewProjection * vec4<f32>(position, 1.0);
    output.world = position;
    output.normal = normal;
    output.material = u32(material + 0.5);
    return output;
}

@fragment
fn hallwayFragmentMain(input: MeshOutput) -> @location(0) vec4<f32> {
    let material = materials[input.material];
    let normal = normalize(input.normal);
    let viewDirection = normalize(camera.eye.xyz - input.world);
    let mainDirection = normalize(camera.mainLightDirection.xyz);
    var illumination = vec3<f32>(0.28);
    var specular = vec3<f32>(0.0);

    if shadowSettings.lightState.x > 0.5 {
        let visibility = select(
            1.0,
            mappedVisibility(input.world + normal * 0.004, 0u),
            shadowSettings.lightState.w > 0.5,
        );
        let diffuse = max(dot(normal, mainDirection), 0.0) * visibility;
        illumination += vec3<f32>(0.72) * diffuse;
        let mainHalf = normalize(mainDirection + viewDirection);
        let exponent = mix(72.0, 8.0, material.properties.x);
        specular += pow(max(dot(normal, mainHalf), 0.0), exponent) *
            material.properties.y * diffuse * 0.3;
    }

    for (var index = 0u; index < 2u; index += 1u) {
        if localLightEnabled(index) {
            let light = shadowSettings.localPositions[index];
            let toLight = light.xyz - (input.world + normal * 0.004);
            let distance = max(length(toLight), 0.04);
            let direction = toLight / distance;
            let visibility = select(
                1.0,
                mappedVisibility(input.world + normal * 0.004, index + 1u),
                shadowSettings.lightState.w > 0.5,
            );
            let diffuse = max(dot(normal, direction), 0.0);
            let attenuation = light.w / (1.0 + 0.75 * distance * distance);
            illumination += vec3<f32>(1.0, 0.72, 0.42) *
                diffuse * visibility * attenuation;
            let localHalf = normalize(direction + viewDirection);
            let exponent = mix(72.0, 8.0, material.properties.x);
            specular += vec3<f32>(1.0, 0.78, 0.48) *
                pow(max(dot(normal, localHalf), 0.0), exponent) *
                material.properties.y * diffuse * visibility * attenuation * 0.25;
        }
    }

    let base = material.baseColor.rgb;
    let emission = material.emission.rgb * material.properties.z;
    return vec4<f32>(base * illumination + specular + emission, 1.0);
}

struct ShadowCamera {
    viewProjection: mat4x4<f32>,
};

@group(0) @binding(0) var<uniform> shadowCamera: ShadowCamera;

@vertex
fn hallwayShadowVertexMain(@location(0) position: vec3<f32>) -> @builtin(position) vec4<f32> {
    return shadowCamera.viewProjection * vec4<f32>(position, 1.0);
}
