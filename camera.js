import { glm, Vec2, Vec3, Vec4, Quat } from "./glm.js";
import { Entity } from "./entity.js";

export function GetWorldUp() {
    return new Vec3(0, 1, 0);
}

export function GetWorldForward() {
    return new Vec3(0, 0, -1);
}

export class Camera extends Entity
{
    static _activeCamera = null;

    /**
     * @returns {Camera}
     */
    static getActiveCamera() {
        return Camera._activeCamera;
    }

    /**
     * @param {Camera} camera
     */
    static setActiveCamera(camera) {
        Camera._activeCamera = camera;
    }

    setActiveCamera() {
        Camera.setActiveCamera(this);
    }

    /**
     * @param {Entity|Scene} parent 
     * @param {String} name 
     */
    constructor(parent = null, name = '') {
        super(parent, name);

        this._clip = [0.1, 1000.0];
        this._up = GetWorldUp();

        // Perspective
        this._fovx = glm.radians(45.0);
        this._aspect = 1920 / 1080;

        // Orthographic
        this._viewportSize = new Vec2(100, 100);
        this._viewportScale = new Vec4(-0.5, 0.5, 0.5, -0.5);

        if (Camera._activeCamera == null) {
            Camera._activeCamera = this;
        }
    }

    /**
     * @param {number} zmin
     * @param {number} zmax
     */
    setClip(zmin, zmax) {
        this._clip[0] = zmin;
        this._clip[1] = zmax;
    }

    /**
     * @returns {Array<number>}
     */
    getClip() {
        return this._clip;
    }

    /**
     * @param {number} fovx
     */
    setFOVX(fovx) {
        this._fovx = fovx;
    }

    /**
     * @param {number} fovx
     */
    setFOVY(fovy) {
        this._fovx = 2.0 * Math.atan(Math.tan(fovy * 0.5) * this.aspect);
    }

    setAspect(aspect) {
        this._aspect = aspect;
    }

    /**
     * @param {Vec3} up
     */
    setUp(up) {
        this._up = up;
    }

    /**
     * @returns {Vec3}
     */
    getUp() {
        return this._up;
    }

    /**
     * @param {Vec3} forward
     */
    setForward(forward) {
        forward = forward.normalize();

        if (forward.add(this._up).length2() == 0) { // (forward + up) == vec3(0)
            this.transform.orientation = Quat.fromEulerAngles(new Vec3(glm.radians(-90), 0, 0));
        }
        else {
            this.transform.orientation = Quat.lookAt(forward, this._up);
        }
    }

    /**
     * @returns {Vec3}
     */
    getForward() {
        return this.transform.orientation.rotate(GetWorldForward());
    }

    /**
     * @returns {Vec3}
     */
    getRight() {
        return this.getForward().cross(this.getUp()).normalize();
    }

    getWorldForward() {
        return this.getWorldOrientation().rotate(GetWorldForward());
    }

    getWorldRight() {
        return this.getWorldForward().cross(this.getUp()).normalize();
    }

    /**
     * @returns {Mat4}
     */
    getView() {
        let eye = this.getWorldPosition();
        let center = eye.add(this.getWorldForward());
        return glm.lookAt(
            eye,
            center,
            this.getUp()
        );
    }

    /**
     * @returns {Mat4}
     */
    getProjection() {
        return glm.perspective(
            this._fovx,
            this._aspect,
            this._clip[0],
            this._clip[1]
        );
    }

};