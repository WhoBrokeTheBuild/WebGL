
import { gl } from "./gl.js";
import { Shader } from "./shader.js";

export class Material
{
    static _whiteTexture = null;

    /** @return {WebGLTexture} */
    static getWhiteTexture() {
        if (!this._whiteTexture) {
            console.log('Creating white texture');

            this._whiteTexture = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, this._whiteTexture);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA,
                gl.UNSIGNED_BYTE, new Uint8Array([ 255, 255, 255, 255 ]));
        }
        return this._whiteTexture;
    }

    static _blackTexture = null;

    /** @return {WebGLTexture} */
    static getBlackTexture() {
        if (!this._blackTexture) {
            console.log('Creating black texture');

            this._blackTexture = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, this._blackTexture);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA,
                gl.UNSIGNED_BYTE, new Uint8Array([ 0, 0, 0, 255 ]));
        
            gl.bindTexture(gl.TEXTURE_2D, null);
        }
        return this._blackTexture;
    }

    static _defaultMaterial = null;

    /** @type {Material} */
    static getDefaultMaterial() {
        if (!Material._defaultMaterial) {
            Material._defaultMaterial = new Material();
        }
        return Material._defaultMaterial;
    }

    constructor() {
        this.baseColorMap = Material.getWhiteTexture();
        this.baseColorFactor = [1, 1, 1, 1];

        this.normalMap = Material.getWhiteTexture();
        this.normalScale = 1;

        this.emissiveMap = Material.getBlackTexture();
        this.emissiveFactor = [0, 0, 0];

        this.occlusionMap = Material.getWhiteTexture();
        this.occlusionStrength = 1;

        this.metallicRoughnessMap = Material.getBlackTexture();
        this.metallicFactor = 1;
        this.roughnessFactor = 1;
    }

    bind() {
        let shader = Shader.getActiveShader();
        if (!shader) {
            return;
        }

        shader.bind();

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.baseColorMap);
        
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, this.normalMap);
        
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, this.emissiveMap);
        
        gl.activeTexture(gl.TEXTURE3);
        gl.bindTexture(gl.TEXTURE_2D, this.occlusionMap);

        gl.activeTexture(gl.TEXTURE4);
        gl.bindTexture(gl.TEXTURE_2D, this.metallicRoughnessMap);

        gl.uniform1i(shader.getUniformLocation('u_BaseColorMap'), 0);
        gl.uniform1i(shader.getUniformLocation('u_NormalMap'), 1);
        gl.uniform1i(shader.getUniformLocation('u_EmissiveMap'), 2);
        gl.uniform1i(shader.getUniformLocation('u_OcclusionMap'), 3);
        gl.uniform1i(shader.getUniformLocation('u_MetallicRoughnessMap'), 4);

        gl.uniform4f(shader.getUniformLocation('u_BaseColorFactor'), ...this.baseColorFactor);
        gl.uniform1f(shader.getUniformLocation('u_NormalScale'), this.normalScale);
        gl.uniform3f(shader.getUniformLocation('u_EmissiveFactor'), ...this.emissiveFactor);
        gl.uniform1f(shader.getUniformLocation('u_OcclusionStrength'), this.occlusionStrength);
        gl.uniform1f(shader.getUniformLocation('u_MetallicFactor'), this.metallicFactor);
        gl.uniform1f(shader.getUniformLocation('u_RoughnessFactor'), this.roughnessFactor);
    }
};