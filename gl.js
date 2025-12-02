
/**
 * @type {WebGL2RenderingContext}
 */
export let gl = null;

export function initWebGL(canvas) {
    gl = canvas.getContext('webgl2');
    if (!gl) {
        alert('WebGL2 not supported');
    }
    return gl;
}