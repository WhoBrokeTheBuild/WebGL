
import { Transform } from "./transform.js";

export class Vec2
{
    /**
     * @param {number} x
     * @param {number} y
     */
    constructor(x, y) {
        this.values = new Float32Array([x, y]);
    }

    /**
     * @returns {Vec2}
     */
    copy() {
        return new Vec2(...this.values);
    }

    /**
     * @returns {Vec2}
     */
    static zero() {
        return new Vec2(0, 0);
    }

    /**
     * @returns {Vec2}
     */
    static one() {
        return new Vec2(1, 1);
    }

    /**
     * @returns {number}
     */
    get x() {
        return this.values[0];
    }

    /**
     * @returns {number}
     */
    get y() {
        return this.values[1];
    }

    /**
     * @param {number} value
     */
    set x(value) {
        this.values[0] = value;
    }

    /**
     * @param {number} value
     */
    set y(value) {
        this.values[1] = value;
    }

    /**
     * @returns {number}
     */
    length2() {
        return (
            (this.values[0] * this.values[0]) +
            (this.values[1] * this.values[1])
        );
    }

    /**
     * @returns {number}
     */
    length() {
        return Math.sqrt(this.length2());
    }

    /**
     * @returns {Vec2}
     */
    normalize() {
        let len = this.length();
        return new Vec2(
            this.values[0] / len,
            this.values[1] / len,
        );
    }

    /**
     * @param {number|Vec2} other
     * @returns {Vec2}
     */
    add(other) {
        if (typeof other == "number") {
            return new Vec2(
                this.values[0] + other,
                this.values[1] + other,
            )
        }
        else {
            return new Vec2(
                this.values[0] + other.values[0],
                this.values[1] + other.values[1],
            )
        }
    }

    /**
     * @param {number|Vec2} other
     * @returns {Vec2}
     */
    sub(other) {
        if (typeof other == "number") {
            return new Vec2(
                this.values[0] - other,
                this.values[1] - other,
            )
        }
        else {
            return new Vec2(
                this.values[0] - other.values[0],
                this.values[1] - other.values[1],
            )
        }
    }

    subtract = this.sub;

    /**
     * @param {number|Vec2} other
     * @returns {Vec2}
     */
    mul(other) {
        if (typeof other == "number") {
            return new Vec2(
                this.values[0] * other,
                this.values[1] * other,
            )
        }
        else {
            return new Vec2(
                this.values[0] * other.values[0],
                this.values[1] * other.values[1],
            )
        }
    }

    multiply = this.mul;

    /**
     * @param {number|Vec2} other
     * @returns {Vec2}
     */
    div(other) {
        if (typeof other == "number") {
            return new Vec2(
                this.values[0] / other,
                this.values[1] / other,
            )
        }
        else {
            return new Vec2(
                this.values[0] / other.values[0],
                this.values[1] / other.values[1],
            )
        }
    }

    divide = this.div;

    /**
     * @param {Vec2} other
     * @returns {number}
     */
    dot(other) {
        return (
            (this.values[0] * other.values[0]) +
            (this.values[1] * other.values[1])
        );
    }
};

export class Vec3
{
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    constructor(x, y, z) {
        this.values = new Float32Array([x, y, z]);
    }

    /**
     * @returns {Vec3}
     */
    copy() {
        return new Vec3(...this.values);
    }

    /**
     * @returns {Vec3}
     */
    static zero() {
        return new Vec3(0, 0, 0);
    }

    /**
     * @returns {Vec3}
     */
    static one() {
        return new Vec3(1, 1, 1);
    }

    /**
     * @returns {number}
     */
    get x() {
        return this.values[0];
    }

    /**
     * @returns {number}
     */
    get y() {
        return this.values[1];
    }

    /**
     * @returns {number}
     */
    get z() {
        return this.values[2];
    }

    /**
     * @param {number} value
     */
    set x(value) {
        this.values[0] = value;
    }

    /**
     * @param {number} value
     */
    set y(value) {
        this.values[1] = value;
    }

    /**
     * @param {number} value
     */
    set z(value) {
        this.values[2] = value;
    }

    /**
     * @returns {number}
     */
    length2() {
        return (
            (this.values[0] * this.values[0]) +
            (this.values[1] * this.values[1]) +
            (this.values[2] * this.values[2])
        );
    }

    /**
     * @returns {number}
     */
    length() {
        return Math.sqrt(this.length2());
    }

    /**
     * @returns {Vec3}
     */
    normalize() {
        let len = this.length();
        return new Vec3(
            this.values[0] / len,
            this.values[1] / len,
            this.values[2] / len,
        );
    }

    /**
     * @param {number|Vec3} other
     * @returns {Vec3}
     */
    add(other) {
        if (typeof other == "number") {
            return new Vec3(
                this.values[0] + other,
                this.values[1] + other,
                this.values[2] + other,
            )
        }
        else {
            return new Vec3(
                this.values[0] + other.values[0],
                this.values[1] + other.values[1],
                this.values[2] + other.values[2],
            )
        }
    }

    /**
     * @param {number|Vec3} other
     * @returns {Vec3}
     */
    sub(other) {
        if (typeof other == "number") {
            return new Vec3(
                this.values[0] - other,
                this.values[1] - other,
                this.values[2] - other,
            )
        }
        else {
            return new Vec3(
                this.values[0] - other.values[0],
                this.values[1] - other.values[1],
                this.values[2] - other.values[2],
            )
        }
    }

    subtract = this.sub;

    /**
     * @param {number|Vec3} other
     * @returns {Vec3}
     */
    mul(other) {
        if (typeof other == "number") {
            return new Vec3(
                this.values[0] * other,
                this.values[1] * other,
                this.values[2] * other,
            )
        }
        else {
            return new Vec3(
                this.values[0] * other.values[0],
                this.values[1] * other.values[1],
                this.values[2] * other.values[2],
            )
        }
    }

    multiply = this.mul;

    /**
     * @param {number|Vec3} other
     * @returns {Vec3}
     */
    div(other) {
        if (typeof other == "number") {
            return new Vec3(
                this.values[0] / other,
                this.values[1] / other,
                this.values[2] / other,
            )
        }
        else {
            return new Vec3(
                this.values[0] / other.values[0],
                this.values[1] / other.values[1],
                this.values[2] / other.values[2],
            )
        }
    }

    divide = this.div;

    /**
     * @param {Vec3} other
     * @returns {number}
     */
    dot(other) {
        return (
            (this.values[0] * other.values[0]) +
            (this.values[1] * other.values[1]) +
            (this.values[2] * other.values[2])
        );
    }

    /**
     * @param {Vec3} other
     * @returns {Vec3}
     */
    cross(other) {
        return new Vec3(
            this.values[1] * other.values[2] - this.values[2] * other.values[1],
            this.values[2] * other.values[0] - this.values[0] * other.values[2],
            this.values[0] * other.values[1] - this.values[1] * other.values[0],
        );
    }

    invSqrt() {
        return new Vec3(
            1 / Math.sqrt(this.x),
            1 / Math.sqrt(this.y),
            1 / Math.sqrt(this.z),
        );
    }
};

export class Vec4
{
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} w
     */
    constructor(x, y, z, w) {
        this.values = new Float32Array([x, y, z, w]);
    }

    /**
     * @returns {Vec4}
     */
    copy() {
        return new Vec4(...this.values);
    }

    /**
     * @returns {Vec4}
     */
    static zero() {
        return new Vec4(0, 0, 0, 0);
    }

    /**
     * @returns {Vec4}
     */
    static one() {
        return new Vec4(1, 1, 1, 1);
    }

    /**
     * @returns {number}
     */
    get x() {
        return this.values[0];
    }

    /**
     * @returns {number}
     */
    get y() {
        return this.values[1];
    }

    /**
     * @returns {number}
     */
    get z() {
        return this.values[2];
    }

    /**
     * @returns {number}
     */
    get w() {
        return this.values[3];
    }

    /**
     * @param {number} value
     */
    set x(value) {
        this.values[0] = value;
    }

    /**
     * @param {number} value
     */
    set y(value) {
        this.values[1] = value;
    }

    /**
     * @param {number} value
     */
    set z(value) {
        this.values[2] = value;
    }

    /**
     * @param {number} value
     */
    set w(value) {
        this.values[3] = value;
    }

    /**
     * @returns {number}
     */
    length2() {
        return (
            (this.values[0] * this.values[0]) +
            (this.values[1] * this.values[1]) +
            (this.values[2] * this.values[2]) +
            (this.values[3] * this.values[3])
        );
    }

    /**
     * @returns {number}
     */
    length() {
        return Math.sqrt(this.length2());
    }

    /**
     * @returns {Vec4}
     */
    normalize() {
        let len = this.length();
        return new Vec4(
            this.values[0] / len,
            this.values[1] / len,
            this.values[2] / len,
            this.values[3] / len,
        );
    }

    /**
     * @param {number|Vec4} other
     * @returns {Vec4}
     */
    add(other) {
        if (typeof other == "number") {
            return new Vec4(
                this.values[0] + other,
                this.values[1] + other,
                this.values[2] + other,
                this.values[3] + other,
            )
        }
        else {
            return new Vec4(
                this.values[0] + other.values[0],
                this.values[1] + other.values[1],
                this.values[2] + other.values[2],
                this.values[3] + other.values[3],
            )
        }
    }

    /**
     * @param {number|Vec4} other
     * @returns {Vec4}
     */
    sub(other) {
        if (typeof other == "number") {
            return new Vec4(
                this.values[0] - other,
                this.values[1] - other,
                this.values[2] - other,
                this.values[3] - other,
            )
        }
        else {
            return new Vec4(
                this.values[0] - other.values[0],
                this.values[1] - other.values[1],
                this.values[2] - other.values[2],
                this.values[3] - other.values[3],
            )
        }
    }

    subtract = this.sub;

    /**
     * @param {number|Vec4} other
     * @returns {Vec4}
     */
    mul(other) {
        if (typeof other == "number") {
            return new Vec4(
                this.values[0] * other,
                this.values[1] * other,
                this.values[2] * other,
                this.values[3] * other,
            )
        }
        else {
            return new Vec4(
                this.values[0] * other.values[0],
                this.values[1] * other.values[1],
                this.values[2] * other.values[2],
                this.values[3] * other.values[3],
            )
        }
    }

    multiply = this.mul;

    /**
     * @param {number|Vec4} other
     * @returns {Vec4}
     */
    div(other) {
        if (typeof other == "number") {
            return new Vec4(
                this.values[0] / other,
                this.values[1] / other,
                this.values[2] / other,
                this.values[3] / other,
            )
        }
        else {
            return new Vec4(
                this.values[0] / other.values[0],
                this.values[1] / other.values[1],
                this.values[2] / other.values[2],
                this.values[3] / other.values[3],
            )
        }
    }

    divide = this.div;

    /**
     * @param {Vec4} other
     * @returns {number}
     */
    dot(other) {
        return (
            (this.values[0] * other.values[0]) +
            (this.values[1] * other.values[1]) +
            (this.values[2] * other.values[2]) +
            (this.values[3] * other.values[3])
        );
    }
};

export class Mat4
{
    /**
     * @param {Array|Float32Array} values
     */
    constructor(values) {
        this.values = new Float32Array(values);
    }

    /**
     * @returns {Mat4}
     */
    copy() {
        return new Mat4(this.values);
    }

    /**
     * @returns {Mat4}
     */
    static zero() {
        return new Mat4([
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0,
        ]);
    }

    /**
     * @returns {Mat4}
     */
    static identity() {
        return new Mat4([
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1,
        ]);
    }

    /**
     * @param {Mat4} other
     * @returns {Mat4}
     */
    mul(other) {
        let a = this.values;
        let b = other.values;
        return new Mat4([
            a[12] * b[3] + a[8]  * b[2] + a[4] * b[1] + a[0] * b[0],
            a[13] * b[3] + a[9]  * b[2] + a[5] * b[1] + a[1] * b[0],
            a[14] * b[3] + a[10] * b[2] + a[6] * b[1] + a[2] * b[0],
            a[15] * b[3] + a[11] * b[2] + a[7] * b[1] + a[3] * b[0],

            a[12] * b[7] + a[8]  * b[6] + a[4] * b[5] + a[0] * b[4],
            a[13] * b[7] + a[9]  * b[6] + a[5] * b[5] + a[1] * b[4],
            a[14] * b[7] + a[10] * b[6] + a[6] * b[5] + a[2] * b[4],
            a[15] * b[7] + a[11] * b[6] + a[7] * b[5] + a[3] * b[4],

            a[12] * b[11] + a[8]  * b[10] + a[4] * b[9] + a[0] * b[8],
            a[13] * b[11] + a[9]  * b[10] + a[5] * b[9] + a[1] * b[8],
            a[14] * b[11] + a[10] * b[10] + a[6] * b[9] + a[2] * b[8],
            a[15] * b[11] + a[11] * b[10] + a[7] * b[9] + a[3] * b[8],

            a[12] * b[15] + a[8]  * b[14] + a[4] * b[13] + a[0] * b[12],
            a[13] * b[15] + a[9]  * b[14] + a[5] * b[13] + a[1] * b[12],
            a[14] * b[15] + a[10] * b[14] + a[6] * b[13] + a[2] * b[12],
            a[15] * b[15] + a[11] * b[14] + a[7] * b[13] + a[3] * b[12],
        ])
    }

    /**
     * @returns {Mat4}
     */
    transpose() {
        let a = this.values;
        return new Mat4([
            a[0], a[4], a[8],  a[12],
            a[1], a[5], a[9],  a[13],
            a[2], a[6], a[10], a[14],
            a[3], a[7], a[11], a[15],
        ]);
    }

    /**
     * @param {Vec3} amount
     * @returns {Mat4}
     */
    static translate(amount) {
        return new Mat4([
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            amount.x, amount.y, amount.z, 1,
        ]);
    }

    /**
     * @param {Vec3} amount
     * @returns {Mat4}
     */
    translate(amount) {
        return this.mul(Mat4.translate(amount));
    }

    /**
     * @param {number} angle
     * @param {Vec3} axis
     * @returns {Mat4}
     */
    static rotate(angle, axis) {
        let cos0 = Math.cos(angle);
        let sin0 = Math.sin(angle);
        let invcos0 = 1 - cos0;

        axis = axis.normalize();

        return new Mat4([
            cos0 + invcos0          * axis.x        * axis.x,
                   invcos0 * axis.x * axis.y + sin0 * axis.z,
                   invcos0 * axis.x * axis.z - sin0 * axis.y,
            0,

                   invcos0 * axis.y * axis.x - sin0 * axis.z,
            cos0 + invcos0          * axis.y        * axis.y,
                   invcos0 * axis.y * axis.z + sin0 * axis.x,
            0,

                   invcos0 * axis.z * axis.x + sin0 * axis.y,
                   invcos0 * axis.z * axis.y - sin0 * axis.x,
            cos0 + invcos0          * axis.z        * axis.z,
            0,

            0, 0, 0, 1,
        ]);
    }

    /**
     * @param {number} angle
     * @param {Vec3} axis
     * @returns {Mat4}
     */
    rotate(angle, axis) {
        return this.mul(Mat4.rotate(angle, axis));
    }

    /**
     * @param {Vec3} amount
     * @returns {Mat4}
     */
    static scale(amount) {
        return new Mat4([
            amount.x, 0,        0,        0,
            0,        amount.y, 0,        0,
            0,        0,        amount.z, 0,
            0,        0,        0,        1,
        ]);
    }

    /**
     * @param {Vec3} amount
     * @returns {Mat4}
     */
    scale(amount) {
        return this.mul(Mat4.scale(amount));
    }

    /**
     * @returns {Transform|null}
     */
    decompose() {
        let values = this.values.slice();

        let _scale = (vec, desiredLength) => {
            return vec.mul(desiredLength).div(vec.length());
        };

        let _combine = (a, b, aScale, bScale) => {
            return (a.mul(aScale).add(b.mul(bScale)));
        };

        // Normalize

        if (glm.almostEqual(values[15], 0)) {
            return null;
        }

        for (let i = 0; i < 14; ++i) {
            values[i] /= values[15];
        }

        // TODO: PerspectiveMatrix ???

        let translation = Vec3.zero();
        let orientation = Quat.zero();
        let scale = Vec3.one();
        let skew = Vec3.zero();

        translation = new Vec3(values[12], values[13], values[14]);
        values[12] = values[13] = values[14] = 0;

        let rows = [
            new Vec3(values[0], values[1], values[2]),
            new Vec3(values[4], values[5], values[6]),
            new Vec3(values[8], values[9], values[10]),
        ];

        scale.x = rows[0].length();

        rows[0] = _scale(rows[0], 1);

        skew.z = rows[0].dot(rows[1]);
        rows[1] = _combine(rows[1], rows[0], 1, -skew.z);

        scale.y = rows[1].length();
        rows[1] = _scale(rows[1], 1);
        skew.z /= scale.y;

        skew.y = rows[0].dot(rows[2]);
        rows[2] = _combine(rows[2], rows[0], 1, -skew.y);
        skew.x = rows[1].dot(rows[2]);
        rows[2] = _combine(rows[2], rows[1], 1, -skew.x);

        scale.z = rows[2].length();
        rows[2] = _scale(rows[2], 1);
        skew.y /= scale.z;
        skew.x /= scale.z;

        let pdum3 = rows[1].cross(rows[2]);
        if (rows[0].dot(pdum3) < 0) {
            for (let i = 0; i < 3; ++i) {
                scale.values[i] *= -1;
                rows[i] = rows[i].mul(-1);
            }
        }

        let trace = rows[0].x + rows[1].y + rows[2].z;
        if (trace > 0) {
            let root = Math.sqrt(trace + 1);
            orientation.w = 0.5 * root;
            root = 0.5 / root;
            orientation.x = root * (rows[1].z - rows[2].y);
            orientation.y = root * (rows[2].x - rows[0].z);
            orientation.z = root * (rows[0].y - rows[1].x);
        }
        else {
            let next = [1, 2, 0];
            let i = 0;
            if (rows[1].y > rows[0].x) {
                i = 1;
            }
            if (rows[2].z > rows[i].values[i]) {
                i = 2;
            }
            let j = next[i];
            let k = next[j];

            let root = Math.sqrt(rows[i].values[i] - rows[j].values[j] - rows[k].values[k] + 1);

            orientation.x = 0.5 * root;
            root = 0.5 / root;
            orientation.y = root * (rows[i].values[j] + rows[j].values[i]);
            orientation.z = root * (rows[i].values[k] + rows[k].values[i]);
            orientation.w = root * (rows[j].values[k] - rows[k].values[j]);
        }

        return new Transform(translation, orientation, scale);
    }
};

export class Quat
{
    /**
     * @param {number} w
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    constructor(w, x, y, z) {
        this.values = new Float32Array([w, x, y, z]);
    }

    /**
     * @returns {Quat}
     */
    copy() {
        return new Quat(...this.values);
    }

    // TODO: Rename?
    /**
     * @returns {Quat}
     */
    static zero() {
        // return Quat.fromEulerAngles(Vec3.zero());
        return new Quat(1, 0, 0, 0);
    }

    /**
     * @returns {number}
     */
    get w() {
        return this.values[0];
    }

    /**
     * @returns {number}
     */
    get x() {
        return this.values[1];
    }

    /**
     * @returns {number}
     */
    get y() {
        return this.values[2];
    }

    /**
     * @returns {number}
     */
    get z() {
        return this.values[3];
    }

    /**
     * @param {number} value
     */
    set w(value) {
        this.values[0] = value;
    }

    /**
     * @param {number} value
     */
    set x(value) {
        this.values[1] = value;
    }

    /**
     * @param {number} value
     */
    set y(value) {
        this.values[2] = value;
    }

    /**
     * @param {number} value
     */
    set z(value) {
        this.values[3] = value;
    }

    /**
     *
     * @param {number} angle
     * @param {Vec3} axis
     */
    static fromAngleAxis(angle, axis) {
        axis = axis.mul(Math.sin(angle * 0.5));
        return new Quat(Math.cos(angle * 0.5), axis.x, axis.y, axis.z);
    }

    // TODO: glm/ext/quaternion_trigonometric.inl
    // angle();
    // axis();

    /**
     * @param {Vec3} direction
     * @param {Vec3} up
     * @returns {Quat}
     */
    static lookAt(direction, up) {
        let row2 = new Vec3(-direction.x, -direction.y, -direction.z);
        let right = up.cross(row2);
        let row0 = right.mul(1 / Math.sqrt(Math.max(0.00001, right.dot(right))));
        let row1 = row2.cross(row0);

        return Quat.fromMatrix(
            new Mat4([
                row0.x, row0.y, row0.z, 0,
                row1.x, row1.y, row1.z, 0,
                row2.x, row2.y, row2.z, 0,
                0,      0,      0,      1,
            ])
        );
    }

    /**
     * @param {Mat4} matrix
     */
    static fromMatrix(matrix) {
        let m = matrix.values;

        let x = m[0]  - m[5] - m[10];
        let y = m[5]  - m[0] - m[10];
        let z = m[10] - m[0] - m[5];
        let w = m[0]  + m[5] + m[10];

        let index = 0;
        let maxValue = w;

        if (x > maxValue) {
            maxValue = x;
            index = 1;
        }

        if (y > maxValue) {
            maxValue = y;
            index = 2;
        }

        if (z > maxValue) {
            maxValue = z;
            index = 3;
        }

        maxValue = Math.sqrt(maxValue + 1) * 0.5;
        let mult = 0.25 / maxValue;

        switch (index)
        {
        case 0:
            return new Quat(
                maxValue,
                (m[6] - m[9]) * mult,
                (m[8] - m[2]) * mult,
                (m[1] - m[4]) * mult
            );
        case 1:
            return new Quat(
                (m[6] - m[9]) * mult,
                maxValue,
                (m[1] + m[4]) * mult,
                (m[4] + m[2]) * mult
            );
        case 2:
            return new Quat(
                (m[8] - m[2]) * mult,
                (m[1] + m[4]) * mult,
                maxValue,
                (m[6] + m[9]) * mult
            );
        case 3:
            return new Quat(
                (m[1] - m[4]) * mult,
                (m[4] + m[2]) * mult,
                (m[6] + m[9]) * mult,
                maxValue
            );
        default:
            debugger;
        }
    }

    /**
     * @param {Vec3} angles
     */
    static fromEulerAngles(angles) {
        let cx = Math.cos(angles.x * 0.5);
        let cy = Math.cos(angles.y * 0.5);
        let cz = Math.cos(angles.z * 0.5);
        let sx = Math.sin(angles.x * 0.5);
        let sy = Math.sin(angles.y * 0.5);
        let sz = Math.sin(angles.z * 0.5);

        return new Quat(
            cx * cy * cz + sx * sy * sz,
            sx * cy * cz - cx * sy * sz,
            cx * sy * cz + sx * cy * sz,
            cx * cy * sz - sx * sy * cz,
        );
    }

    /**
     * 
     * @returns {Vec3}
     */
    eulerAngles() {
        return new Vec3(this.pitch(), this.yaw(), this.roll());
    }

    pitch() {
        let y = 2 * (this.x * this.y + this.w * this.z);
        let x = this.w * this.w + this.x * this.x - this.y * this.y - this.z * this.z;

        // Avoid atan2(0, 0)
        if (glm.almostEqual(x, 0) && glm.almostEqual(y, 0)) {
            return 0;
        }

        return Math.atan2(y, x);
    }

    yaw() {
        let y = 2 * this.y * this.z + this.w * this.x;
        let x = this.w * this.w - this.x * this.x - this.y * this.y + this.z * this.z;

        // Avoid atan2(0, 0)
        if (glm.almostEqual(x, 0) && glm.almostEqual(y, 0)) {
            return 0;
        }

        return Math.atan2(y, x);
    }

    roll() {
        return Math.asin(glm.clamp(-2 * (this.x * this.z - this.w * this.y), -1, 1));
    }

    /**
     * @param {Quat} other
     * @returns {Quat}
     */
    mul(other) {
        return new Quat(
            this.w * other.w - this.x * other.x - this.y * other.y - this.z * other.z,
            this.w * other.x + this.x * other.w + this.y * other.z - this.z * other.y,
            this.w * other.y + this.y * other.w + this.z * other.x - this.x * other.z,
            this.w * other.z + this.z * other.w + this.x * other.y - this.y * other.x,
        );
    }

    multiply = this.mul;

    /**
     * @param {Vec3} v
     */
    rotate(v) {
        let u = new Vec3(this.x, this.y, this.z);
        let uv = u.cross(v);
        let uuv = u.cross(uv);

        return v.add(uv.mul(this.w).add(uuv)).mul(2);
    }

    matrix() {
        let xx = this.x * this.x;
		let yy = this.y * this.y;
		let zz = this.z * this.z;
		let xz = this.x * this.z;
		let xy = this.x * this.y;
		let yz = this.y * this.z;
		let wx = this.w * this.x;
		let wy = this.w * this.y;
		let wz = this.w * this.z;

        return new Mat4([
            1 - 2 * (yy + zz),
            2 * (xy + wz),
            2 * (xz - wy),
            0,

            2 * (xy - wz),
            1 - 2 * (xx +  zz),
            2 * (yz + wx),
            0,

            2 * (xz + wy),
            2 * (yz - wx),
    		1 - 2 * (xx +  yy),
            0,

            0, 0, 0, 1,
        ]);
    }

};

export class glm
{
    static degrees(radians) {
        return radians * 57.29577951308232;
        // return (radians / Math.PI) * 180.0;
    }

    static radians(degrees) {
        return degrees * 0.017453292519943295;
        // return Math.PI * (degrees / 180.0);
    }

    static EPSILON = 0.000002;

    static almostEqual(a, b, precision = glm.EPSILON) {
        return Math.abs(a - b) <= precision;
    }

    static clamp(value, min, max) {
        if (value < min) {
            return min;
        }

        if (value > max) {
            return max;
        }

        return value;
    }

    static powerOfTwo(value) {
        return (Math.log2(value) % 1) === 0;
    }

    // LH ???
    /**
     *
     * @param {Vec3} eye
     * @param {Vec3} center
     * @param {Vec3} up
     * @returns {Mat4}
     */
    static lookAt(eye, center, up) {
        let f = center.sub(eye).normalize();
        let s = f.cross(up).normalize();
        let u = s.cross(f).normalize();

        return new Mat4([
             s.x,         u.x,        -f.x,        0,
             s.y,         u.y,        -f.y,        0,
             s.z,         u.z,        -f.z,        0,
            -s.dot(eye), -u.dot(eye),  f.dot(eye), 1,
        ]);
    }

    // RH ZO?
    /**
     * @param {number} fovy
     * @param {number} aspect
     * @param {number} near
     * @param {number} far
     * @returns {Mat4}
     */
    static perspective(fovy, aspect, near, far) {

		// assert(abs(aspect - std::numeric_limits<T>::epsilon()) > static_cast<T>(0));

        let tanHalfFovy = Math.tan(fovy / 2);

        return new Mat4([
            1 / (aspect * tanHalfFovy), 0, 0, 0,
            0, 1 / tanHalfFovy, 0, 0,
            0, 0, far / (near - far), -1,
            0, 0, -(far * near) / (far - near),  0,
        ]);
    }
};
