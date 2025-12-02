
import { Vec3 } from "./glm.js";

export class Bounds
{
    constructor() {
        this._min = null;
        this._max = null;
    }

    /**
     * @returns {Vec3}
     */
    get min() {
        if (!this._min) {
            return Vec3.zero();
        }

        return this._min;
    }

    /**
     * @returns {Vec3}
     */
    get max() {
        if (!this._max) {
            return Vec3.zero();
        }

        return this._max;
    }

    /**
     * @returns {Vec3}
     */
    get center() {
        return this.min.add(this.max).mul(0.5);
    }

    /**
     * @param {Vec3|Bounds} other 
     */
    extend(other) {
        if (other instanceof Vec3) {
            if (!this._min) {
                this._min = other.copy();
            }
    
            if (!this._max) {
                this._max = other.copy();
            }
    
            for (let i = 0; i < 3; ++i) {
                if (other.values[i] < this._min.values[i]) {
                    this._min.values[i] = other.values[i];
                }
        
                if (other.values[i] > this._max.values[i]) {
                    this._max.values[i] = other.values[i];
                }
            }
        }
        else if (other instanceof Bounds) {
            this.extend(other.min);
            this.extend(other.max);
        }
    }

    /**
     * @param {Vec3} point 
     * @returns {boolean}
     */
    contains(point) {
        if (!this._min || !this._max) {
            return false;
        }

        for (let i = 0; i < 3; ++i) {
            if (point.values[i] < this._min.values[i] || point.values[i] > this._max.values[i]) {
                return false;
            }
        }

        return true;
    }
}