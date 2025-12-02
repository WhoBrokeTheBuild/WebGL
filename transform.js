
import { Vec3, Mat4, Quat } from "./glm.js";

export class Transform
{
    constructor(position = Vec3.zero(), orientation = Quat.zero(), scale = Vec3.one()) {
        this.position = position;
        this.orientation = orientation;
        this.scale = scale;
    }

    /**
     * @param {Transform} other 
     */
    combine(other) {
        return new Transform(
            this.position.add(other.position),
            this.orientation.mul(other.orientation),
            this.scale.mul(other.scale),
        );
    }

    getRotation() {
        return this.orientation.eulerAngles();
    }

    setRotation(value) {
        this.orientation = Quat.fromEulerAngles(value);
    }

    buildMatrix() {
        let matrix = Mat4.identity();
        matrix = matrix.translate(this.position);
        matrix = matrix.mul(this.orientation.matrix());
        matrix = matrix.scale(this.scale);
        return matrix;
    }

};
