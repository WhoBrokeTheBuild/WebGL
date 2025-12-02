
import { Bounds } from "./bounds.js";
import { Mat4 } from "./glm.js";

export class Scene
{
    constructor() {
        /** @type {Array<Bounds>} */
        this._bounds = new Bounds();

        /** @type {Array<Entity>} */
        this._children = [];
    }

    get bounds() {
        return this._bounds;
    }

    get children() {
        return this._children;
    }

    /**
     * @param {Entity} entity 
     */
    addChild(entity) {
        this._children.push(entity);
        this._bounds.extend(entity.bounds);
    }

    render(matrix = Mat4.identity()) {
        for (let i in this._children) {
            this._children[i].render(matrix);
        }
    }
};