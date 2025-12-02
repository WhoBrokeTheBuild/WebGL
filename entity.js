
import { Transform } from "./transform.js";
import { Bounds } from "./bounds.js";

export class Entity
{
    /**
     * @param {Entity|Scene} parent 
     * @param {String} name 
     */
    constructor(parent = null, name = '') {
        /** @type {Entity|Scene} */
        this.parent = parent;

        /** @type {String} */
        this.name = name;

        /** @type {Transform} */
        this.transform = new Transform();

        /** @type {Bounds} */
        this._bounds = new Bounds();

        /** @type {Array<Mesh>} */
        this._meshes = [];

        /** @type {Array<Entity>} */
        this._children = [];
    }

    get bounds() {
        return this._bounds;
    }

    get meshes() {
        return this._meshes;
    }

    get children() {
        return this._children;
    }

    /**
     * @param {Vec3} position 
     */
    setPosition(position) {
        this.transform.position = position;
    }

    /**
     * @returns {Vec3}
     */
    getPosition() {
        return this.transform.position;
    }

    /**
     * @returns {Vec3}
     */
    getWorldPosition() {
        if (this.parent instanceof Entity) {
            return this.parent.transform.position.add(this.transform.position);
        }
        return this.transform.position;
    }

    /**
     * 
     * @param {Quat} orientation 
     */
    setOrientation(orientation) {
        this.transform.orientation = orientation;
    }

    /**
     * @returns {Quat}
     */
    getOrientation() {
        return this.transform.orientation;
    }

    /**
     * @returns {Quat}
     */
    getWorldOrientation() {
        if (this.parent instanceof Entity) {
            return this.parent.transform.orientation.mul(this.transform.orientation);
        }
        return this.transform.orientation;
    }

    /**
     * @param {Vec3} position 
     */
    setScale(scale) {
        this.transform.scale = scale;
    }

    /**
     * @returns {Vec3}
     */
    getScale() {
        return this.transform.scale;
    }

    /**
     * @returns {Vec3}
     */
    getWorldScale() {
        if (this.parent instanceof Entity) {
            return this.parent.transform.scale.mul(this.transform.scale);
        }
        return this.transform.scale;
    }

    /**
     * @param {Transform} transform 
     */
    setTransform(transform) {
        this.transform = transform;
    }

    /**
     * @returns {Transform}
     */
    getTransform() {
        return this.transform;
    }

    /**
     * @returns {Transform}
     */
    getWorldTransform() {
        if (this.parent instanceof Entity) {
            return this.parent.transform.combine(this.transform);
        }
        return this.transform;
    }

    /**
     * @param {Mesh} mesh 
     */
    addMesh(mesh) {
        this._meshes.push(mesh);
        this.bounds.extend(mesh.bounds);
    }

    /**
     * @param {Entity} entity 
     */
    addChild(entity) {
        this._children.push(entity);
        this.bounds.extend(entity.bounds);
    }

    /**
     * @param {Mat4} matrix 
     */
    render(matrix = Mat4.identity()) {
        matrix = matrix.mul(this.transform.buildMatrix());

        for (let i in this._meshes) {
            this._meshes[i].render(matrix);
        }

        for (let i in this._children) {
            this._children[i].render(matrix);
        }
    }

}