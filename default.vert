#version 300 es

precision highp float;

mat3 CalculateTBN(mat4 model, vec4 normal, vec4 tangent)
{
    mat3 normalMatrix = transpose(inverse(mat3(model)));

    vec3 T = normalize(normalMatrix * tangent.xyz);
    vec3 N = normalize(normalMatrix * normal.xyz);

    // Gram-Schmidt process to re-orthogonalize the TBN vectors
    T = normalize(T - dot(T, N) * N);

    vec3 B = cross(N, T) * tangent.w;

    return mat3(T, B, N);
}

uniform mat4 u_Model;
uniform mat4 u_MVP;

in vec4  a_Position;
in vec4  a_Normal;
in vec4  a_Tangent;
in vec2  a_TexCoord;
in vec4  a_Color;
// attribute uvec4 a_Joints;
// attribute vec4  a_Weights;

out vec3 v_Position;
out vec2 v_TexCoord;
out vec4 v_Color;
out mat3 v_TBN;

void main() {
    vec4 position = a_Position * u_Model;
    v_Position = position.xyz / position.w;

    v_TexCoord = a_TexCoord;
    v_Color = a_Color;

    v_TBN = CalculateTBN(u_Model, a_Normal, a_Tangent);

    gl_Position = vec4(a_Position.xyz, 1) * u_MVP;
}