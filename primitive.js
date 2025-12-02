
import { gl } from "./gl.js";
import { Material } from "./material.js";
import { bindVertexAttributes } from "./vertex.js";

export class Primitive
{
    /**
     * @param {Material} material
     * @param {number} mode
     * @param {ArrayBuffer} vertexBuffer
     * @param {ArrayBuffer} indexBuffer
     */
    constructor(material, mode, count, vertexBuffer, indexBuffer = null) {
        this.material = material;
        this._mode = mode;
        this._count = count;

        this._vertexBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, this._vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertexBuffer, gl.STATIC_DRAW);

        this._indexBuffer = null;
        if (indexBuffer) {
            this._indexBuffer = gl.createBuffer();
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this._indexBuffer);
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indexBuffer, gl.STATIC_DRAW);
        }

        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);
    }

    get mode() {
        return this._mode;
    }

    get count() {
        return this._count;
    }

    render() {
        this.material.bind();

        gl.bindBuffer(gl.ARRAY_BUFFER, this._vertexBuffer);

        bindVertexAttributes();

        if (this._indexBuffer) {
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this._indexBuffer);
            gl.drawElements(this._mode, this._count, gl.UNSIGNED_INT, 0);
        }
        else {
            gl.drawArrays(this._mode, 0, this._count);
        }

        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);
    }
}
