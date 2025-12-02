
import { gl } from "./gl.js";
import { glm, Mat4, Vec3 } from "./glm.js";
import { Primitive } from "./primitive.js";
import { Shader } from "./shader.js";
import { Bounds } from "./bounds.js";
import { Camera } from "./camera.js";

export class Mesh
{
    /**
     * @param {Array<Primitive>} primitives 
     * @param {Bounds} bounds
     */
    constructor(primitives, bounds) {
        this._primitives = primitives;
        this._bounds = bounds;
    }

    get primitives() {
        return this._primitives;
    }

    get bounds() {
        return this._bounds;
    }

    addPrimitive(primitive) {
        this._primitives.push(primitive);
        // TODO: Extend Bounds
    }

    /**
     * @param {Mat4} matrix 
     */
    render(matrix = Mat4.identity()) {
        let shader = Shader.getActiveShader();
        if (!shader) {
            return;
        }

        // TODO: Move
        let camera = Camera.getActiveCamera();

        let model = matrix;
        let view = camera.getView();
        let projection = camera.getProjection();
        let mvp = projection.mul(view).mul(model); // .transpose()

        gl.uniformMatrix4fv(shader.getUniformLocation('u_Model'), false, model.values);
        gl.uniformMatrix4fv(shader.getUniformLocation('u_MVP'), true, mvp.values);

        for (let i = 0; i < this._primitives.length; ++i) {
            this._primitives[i].render(shader);
        }
    }
};