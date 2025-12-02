#version 300 es

precision highp float;

vec4 LinearToSRGB(vec4 color)
{
    return vec4(
        (color.r < 0.0031308 ? 12.92 * color.r : 1.055 * pow(color.r, 1.0 / 2.4) - 0.055),
        (color.g < 0.0031308 ? 12.92 * color.g : 1.055 * pow(color.g, 1.0 / 2.4) - 0.055),
        (color.b < 0.0031308 ? 12.92 * color.b : 1.055 * pow(color.b, 1.0 / 2.4) - 0.055),
        color.a
    );
}

vec4 SRGBToLinear(vec4 color)
{
    return vec4(
        (color.r < 0.04045 ? (1.0 / 12.92) * color.r : pow((color.r + 0.055) * (1.0 / 1.055), 2.4)),
        (color.g < 0.04045 ? (1.0 / 12.92) * color.g : pow((color.g + 0.055) * (1.0 / 1.055), 2.4)),
        (color.b < 0.04045 ? (1.0 / 12.92) * color.b : pow((color.b + 0.055) * (1.0 / 1.055), 2.4)),
        color.a
    );
}


uniform vec4 u_BaseColorFactor;
uniform sampler2D u_BaseColorMap;

uniform float u_NormalScale;
uniform sampler2D u_NormalMap;

uniform vec3 u_EmissiveFactor;
uniform sampler2D u_EmissiveMap;

uniform float u_OcclusionStrength;
uniform sampler2D u_OcclusionMap;

uniform float u_MetallicFactor;
uniform float u_RoughnessFactor;
uniform sampler2D u_MetallicRoughnessMap;



const float c_Pi = 3.14159265358979;

// Small value to protect against divide-by-zero errors
const float c_Epsilon = 0.00001;

// Constant normal incidence Fresnel factor for all dielectrics
const vec3 c_FresnelDielectric = vec3(0.04);

// TODO: Move
const vec3 c_LightRadiance = vec3(1.0);

// Shlick's approximation of the Fresnel factor
vec3 fresnelSchlick(vec3 F0, float cosTheta) {
    // return F0 + (1.0 - F0) * pow(1.0 - cosTheta, 5.0);
    return F0 + (1.0 - F0) * pow(max(0.0, 1.0 - cosTheta), 5.0);
}

// GGX/Towbridge-Reitz normal distribution functions
// Use Disney's reparamaterization of (alpha = roughness^2)
float normalDistributionGGX(float cosLh, float roughness) {
    float alpha = roughness * roughness;
    float alphaSq = alpha * alpha;

    float denom = (cosLh * cosLh) * (alphaSq - 1.0) + 1.0;
    // float denom = (cosLh * alphaSq - cosLh) * cosLh + 1.0
    return alphaSq / (c_Pi * denom * denom);
}

// Single term for separable Schlick-GGX
float geometrySchlickGGX(float cosTheta, float k) {
    return cosTheta / (cosTheta * (1.0 - k) + k);
}

// Schlick-GGX approximation of geometric attenuation function using Smith's method
float geometrySmithGGX(float cosLi, float cosLout, float roughness)
{
    float r = roughness + 1.0;
    float k = (r * r) / 8.0; // Epic suggests using this roughness remapping for analytic lights
    return geometrySchlickGGX(cosLi, k) * geometrySchlickGGX(cosLout, k);
}


in vec3 v_Position;
in vec2 v_TexCoord;
in vec4 v_Color;
in mat3 v_TBN;

out vec4 o_Color;

void main()
{
    // TODO:
    vec3 u_CameraPosition = vec3(2, 2, 2);
    vec3 u_CameraDirection = normalize(vec3(-1, -1, -1));


    vec4 albedo = SRGBToLinear(texture(u_BaseColorMap, v_TexCoord)) * u_BaseColorFactor * v_Color;

    vec3 metallicRoughness = texture(u_MetallicRoughnessMap, v_TexCoord).rgb;
    float roughness = metallicRoughness.g * u_RoughnessFactor;
    float metallic = metallicRoughness.b * u_MetallicFactor;

    roughness = clamp(roughness, 0.04, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);

    // Outgoing light direction (vector from world space fragment position to the eye)
    vec3 Lo = normalize(u_CameraPosition - v_Position);

    // Get current normal and transform to world space
    vec3 N = (2.0 * texture(u_NormalMap, v_TexCoord).rgb - 1.0) * u_NormalScale;
    N = normalize(v_TBN * N);

    // Angle between surface normal and outgoing light direction
    float cosLo = max(0.0, dot(N, Lo));

    // Specular reflection vector
    vec3 Lr = 2.0 * cosLo * N - Lo;

    // Fresnel reflectance at normal incidence (for metals use albedo color)
    vec3 F0 = mix(c_FresnelDielectric, albedo.rgb, metallic);

    vec3 directLighting = vec3(0.0);
    {
        vec3 Li = -u_CameraDirection;
        vec3 Lradiance = c_LightRadiance;

        // Half-vector between Li and Lo
        vec3 Lh = normalize(Li + Lo);

        // Calculate angles between surface normal and light vectors
        float cosLi = max(0.0, dot(N, Li));
        float cosLh = max(0.0, dot(N, Lh));

        // Calculate Fresnel term for direct lighting
        vec3 F = fresnelSchlick(F0, max(0.0, dot(Lh, Lo)));

        // Calculate normal distribution for specular BRDF
        float D = normalDistributionGGX(cosLh, roughness);

        // Calculate geometric attenuation for specular BRDF
        float G = geometrySmithGGX(cosLi, cosLo, roughness);

        // D = 0.0;

        // Diffuse scattering happens due to light being refracted multiple times by a dielectric medium
        // Metals on the other hand, either reflect or absorb energy, so diffuse contribution is always zero
        // To be energy conserving, we must scale diffuse BRDF contribution based on Fresnel factor and metalness
        vec3 kd = mix(vec3(1.0) - F, vec3(0.0), metallic);

        // Lambert diffuse BRDF
        // We don't scale by 1/PI for lighting and material units to be more convenient
        // See https://seblagarde.wordpress.com/2012/01/08/pi-or-not-to-pi-in-game-lighting-equation/
        vec3 diffuseBRDF = kd * (albedo.rgb / c_Pi);

        // Cook-Torrance specular microfacet BRDF
        vec3 specularBRDF = (F * D * G) / max(c_Epsilon, 4.0 * cosLi * cosLo);
        // specularBRDF = vec3(0);

        // Total contribution for this light
        directLighting += (diffuseBRDF + specularBRDF) * Lradiance * cosLi;
    }

    vec3 ambientLighting = vec3(0.0);
    {
        vec3 irradiance = albedo.rgb;

        // Calculate Fresnel term for mabient lighting
        vec3 F = fresnelSchlick(F0, cosLo);

        // Get the diffuse contribution factor (same in direct lighting)
        vec3 kd = mix(vec3(1.0) - F, vec3(0.0), metallic);

        // Irradiance map contains exitant radiance assuming Lambertian BRDF, no need to scale by 1/PI
        vec3 diffuseIBL = kd * albedo.rgb * irradiance;
        // vec3 diffuseIBL = kd * (albedo.rgb / c_Pi);

        ambientLighting = diffuseIBL;
        // ambientLighting = vec3(0.04) * albedo.rgb;
    }

    vec3 color = directLighting + ambientLighting;

    // Ambient Occlusion
    float AO = texture(u_OcclusionMap, v_TexCoord).r;
    color = mix(color, color * AO, u_OcclusionStrength);
    
    // Emissive
    vec3 emissiveLighting = SRGBToLinear(texture(u_EmissiveMap, v_TexCoord)).rgb * u_EmissiveFactor;
    color += emissiveLighting;

    // HDR correction
    color = color / (color + vec3(1.0));

    // Gamma correction
    color = pow(color, vec3(1.0 / 2.2));

    o_Color = vec4(color, albedo.a);
}