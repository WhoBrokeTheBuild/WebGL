
import { gl } from "./gl.js";
import { glm, Vec2, Vec4 } from "./glm.js";
import { Shader } from "./shader.js";

const POSITION_SIZE = 4 * Float32Array.BYTES_PER_ELEMENT;
const NORMAL_SIZE   = 4 * Float32Array.BYTES_PER_ELEMENT;
const TANGENT_SIZE  = 4 * Float32Array.BYTES_PER_ELEMENT;
const TEXCOORD_SIZE = 2 * Float32Array.BYTES_PER_ELEMENT;
const COLOR_SIZE    = 4 * Float32Array.BYTES_PER_ELEMENT;
// const JOINTS_SIZE   = 4 * Uint32Array.BYTES_PER_ELEMENT;
// const WEIGHTS_SIZE  = 4 * Float32Array.BYTES_PER_ELEMENT;

const POSITION_OFFSET = 0;
const NORMAL_OFFSET   = POSITION_OFFSET + POSITION_SIZE;
const TANGENT_OFFSET  =   NORMAL_OFFSET +   NORMAL_SIZE;
const TEXCOORD_OFFSET =  TANGENT_OFFSET +  TANGENT_SIZE;
const COLOR_OFFSET    = TEXCOORD_OFFSET + TEXCOORD_SIZE;
// const JOINTS_OFFSET   =    COLOR_OFFSET +    COLOR_SIZE;
// const WEIGHTS_OFFSET  =   JOINTS_OFFSET +   JOINTS_SIZE;

const INDEX_SIZE = Uint32Array.BYTES_PER_ELEMENT;
const VERTEX_SIZE = (
    POSITION_SIZE +
    NORMAL_SIZE +
    TANGENT_SIZE +
    TEXCOORD_SIZE +
    COLOR_SIZE // +
    // JOINTS_SIZE +
    // WEIGHTS_SIZE
);

// TODO: Auto size index type
export class IndexArrayBuilder
{
    constructor(count) {
        this._count = count;
        // this._buffer = new Uint32Array(this._count);
        this._buffer = new ArrayBuffer(this._count * INDEX_SIZE);
        this._view = new DataView(this._buffer);
    }

    get count() {
        return this._count;
    }

    get buffer() {
        return this._buffer;
    }

    setIndex(index, value) {
        let offset = index * INDEX_SIZE;
        this._view.setUint32(offset, value, true);
    }

    getIndex(index) {
        let offset = index * INDEX_SIZE;
        return this._view.getUint32(offset, true)
    }
}

export class VertexArrayBuilder
{
    constructor(count) {
        this._count = count;
        this._buffer = new ArrayBuffer(this._count * VERTEX_SIZE);
        this._view = new DataView(this._buffer);
        // this.positions = new Float32Array(this._count * 4)
        // this.normals   = new Float32Array(this._count * 4)
        // this.tangents  = new Float32Array(this._count * 4)
        // this.texCoords = new Float32Array(this._count * 2)
        // this.colors    = new Float32Array(this._count * 4)
        // this.joints    = new Uint32Array (this._count * 4)
        // this.weights   = new Float32Array(this._count * 4)
    }

    get count() {
        return this._count;
    }

    get buffer() {
        return this._buffer;
    }

    setPosition(index, values) {
        // let offset = (index * 4);
        // this.positions[offset    ] = values[0];
        // this.positions[offset + 1] = values[1];
        // this.positions[offset + 2] = values[2];
        // this.positions[offset + 3] = values[3];
        let offset = (index * VERTEX_SIZE) + POSITION_OFFSET;
        this._view.setFloat32(offset,      values[0], true);
        this._view.setFloat32(offset + 4,  values[1], true);
        this._view.setFloat32(offset + 8,  values[2], true);
        this._view.setFloat32(offset + 12, values[3], true);
    }

    getPosition(index) {
        // let offset = (index * 4);
        // return new Vec4(
        //     this.positions[offset    ],
        //     this.positions[offset + 1],
        //     this.positions[offset + 2],
        //     this.positions[offset + 3],
        // );
        let offset = (index * VERTEX_SIZE) + POSITION_OFFSET;
        return new Vec4(
            this._view.getFloat32(offset,      true),
            this._view.getFloat32(offset + 4,  true),
            this._view.getFloat32(offset + 8,  true),
            this._view.getFloat32(offset + 12, true),
        );
    }

    setNormal(index, values) {
        // let offset = (index * 4);
        // this.normals[offset    ] = values[0];
        // this.normals[offset + 1] = values[1];
        // this.normals[offset + 2] = values[2];
        // this.normals[offset + 3] = values[3];
        let offset = (index * VERTEX_SIZE) + NORMAL_OFFSET;
        this._view.setFloat32(offset,      values[0], true);
        this._view.setFloat32(offset + 4,  values[1], true);
        this._view.setFloat32(offset + 8,  values[2], true);
        this._view.setFloat32(offset + 12, values[3], true);
    }

    getNormal(index) {
        // let offset = (index * 4);
        // return new Vec4(
        //     this.normals[offset    ],
        //     this.normals[offset + 1],
        //     this.normals[offset + 2],
        //     this.normals[offset + 3],
        // );
        let offset = (index * VERTEX_SIZE) + NORMAL_OFFSET;
        return new Vec4(
            this._view.getFloat32(offset,      true),
            this._view.getFloat32(offset + 4,  true),
            this._view.getFloat32(offset + 8,  true),
            this._view.getFloat32(offset + 12, true),
        );
    }

    setTangent(index, values) {
        // let offset = (index * 4);
        // this.tangents[offset    ] = values[0];
        // this.tangents[offset + 1] = values[1];
        // this.tangents[offset + 2] = values[2];
        // this.tangents[offset + 3] = values[3];
        let offset = (index * VERTEX_SIZE) + TANGENT_OFFSET;
        this._view.setFloat32(offset,      values[0], true);
        this._view.setFloat32(offset + 4,  values[1], true);
        this._view.setFloat32(offset + 8,  values[2], true);
        this._view.setFloat32(offset + 12, values[3], true);
    }

    setTexCoord(index, values) {
        // let offset = (index * 2);
        // this.texCoords[offset    ] = values[0];
        // this.texCoords[offset + 1] = values[1];
        let offset = (index * VERTEX_SIZE) + TEXCOORD_OFFSET;
        this._view.setFloat32(offset,      values[0], true);
        this._view.setFloat32(offset + 4,  values[1], true);
    }

    getTexCoord(index) {
        // let offset = (index * 2);
        // return new Vec2(
        //     this.texCoords[offset    ],
        //     this.texCoords[offset + 1],
        // );
        let offset = (index * VERTEX_SIZE) + TEXCOORD_OFFSET;
        return new Vec2(
            this._view.getFloat32(offset,      true),
            this._view.getFloat32(offset + 4,  true),
        );
    }

    setColor(index, values) {
        // let offset = (index * 4);
        // this.colors[offset    ] = values[0];
        // this.colors[offset + 1] = values[1];
        // this.colors[offset + 2] = values[2];
        // this.colors[offset + 3] = values[3];
        let offset = (index * VERTEX_SIZE) + COLOR_OFFSET;
        this._view.setFloat32(offset,      values[0], true);
        this._view.setFloat32(offset + 4,  values[1], true);
        this._view.setFloat32(offset + 8,  values[2], true);
        this._view.setFloat32(offset + 12, values[3], true);
    }

    // setJoints(index, values) {
    //     // let offset = (index * 4);
    //     // this.joints[offset    ] = values[0];
    //     // this.joints[offset + 1] = values[1];
    //     // this.joints[offset + 2] = values[2];
    //     // this.joints[offset + 3] = values[3];
    //     let offset = (index * VERTEX_SIZE) + JOINTS_OFFSET;
    //     this._view.setUint32(offset,      values[0], true);
    //     this._view.setUint32(offset + 4,  values[1], true);
    //     this._view.setUint32(offset + 8,  values[2], true);
    //     this._view.setUint32(offset + 12, values[3], true);
    // }

    // setWeights(index, values) {
    //     // let offset = (index * 4);
    //     // this.weights[offset    ] = values[0];
    //     // this.weights[offset + 1] = values[1];
    //     // this.weights[offset + 2] = values[2];
    //     // this.weights[offset + 3] = values[3];
    //     let offset = (index * VERTEX_SIZE) + WEIGHTS_OFFSET;
    //     this._view.setFloat32(offset,      values[0], true);
    //     this._view.setFloat32(offset + 4,  values[1], true);
    //     this._view.setFloat32(offset + 8,  values[2], true);
    //     this._view.setFloat32(offset + 12, values[3], true);
    // }

    // TODO: Move
    /**
     * @param {number} mode 
     * @param {IndexArrayBuilder} indexArrayBuilder 
     * @returns 
     */
    calculateTangents(mode, indexArrayBuilder = null) {
        console.log('Calculating Tangents...');

        // Assumes Counter(?) Clockwise

        // Computing tangents for other topologies can cause issues with averaging and such
        // best to just let the modeling software generate those tangents
        if (mode != gl.TRIANGLES) {
            return;
        }

        let processTriangle = (index1, index2, index3) => {
            let v = this.getPosition(index2).sub(this.getPosition(index1));
            let w = this.getPosition(index3).sub(this.getPosition(index1));
            let s = this.getTexCoord(index2).sub(this.getTexCoord(index1));
            let t = this.getTexCoord(index3).sub(this.getTexCoord(index1));

            let direction = 1;
            if (((t.x * s.y) - (t.y * s.x)) < 0) {
                direction = -1;
            }

            let tangent = new Vec4(
                (w.x * s.y - v.x * t.y) * direction,
                (w.y * s.y - v.y * t.y) * direction,
                (w.z * s.y - v.z * t.y) * direction,
                1,
            );

            let normal1 = this.getNormal(index1);
            let normal2 = this.getNormal(index2);
            let normal3 = this.getNormal(index3);

            let tangent1 = tangent.sub(normal1).mul(tangent).mul(normal1).normalize();
            let tangent2 = tangent.sub(normal2).mul(tangent).mul(normal2).normalize();
            let tangent3 = tangent.sub(normal3).mul(tangent).mul(normal3).normalize();

            tangent1.w = 1;
            tangent2.w = 1;
            tangent3.w = 1;

            this.setTangent(index1, tangent1.values);
            this.setTangent(index2, tangent2.values);
            this.setTangent(index3, tangent3.values);
        };

        if (indexArrayBuilder) {
            for (let i = 0; i < indexArrayBuilder.count; i += 3) {
                processTriangle(
                    indexArrayBuilder.getIndex(i),
                    indexArrayBuilder.getIndex(i + 1),
                    indexArrayBuilder.getIndex(i + 2),
                );
            }
        }
        else {
            for (let i = 0; i < this.count; i += 3) {
                processTriangle(i, i + 1, i + 2);
            }
        }
    }
};

export function bindVertexAttributes()
{
    // TODO: Move to draw?
    let shader = Shader.getActiveShader();

    let location = shader.getAttributeLocation('a_Position');
    if (location >= 0) {
        gl.vertexAttribPointer(location, 4, gl.FLOAT, false, VERTEX_SIZE, POSITION_OFFSET);
    }

    location = shader.getAttributeLocation('a_Normal');
    if (location >= 0) {
        gl.vertexAttribPointer(location, 4, gl.FLOAT, false, VERTEX_SIZE, NORMAL_OFFSET);
    }

    location = shader.getAttributeLocation('a_Tangent');
    if (location >= 0) {
        gl.vertexAttribPointer(location, 4, gl.FLOAT, false, VERTEX_SIZE, TANGENT_OFFSET);
    }

    location = shader.getAttributeLocation('a_TexCoord');
    if (location >= 0) {
        gl.vertexAttribPointer(location, 2, gl.FLOAT, false, VERTEX_SIZE, TEXCOORD_OFFSET);
    }

    location = shader.getAttributeLocation('a_Color');
    if (location >= 0) {
        gl.vertexAttribPointer(location, 4, gl.FLOAT, false, VERTEX_SIZE, COLOR_OFFSET);
    }

    // location = shader.getAttributeLocation('a_Joints');
    // if (location >= 0) {
    //     gl.vertexAttribPointer(location, 4, gl.UNSIGNED_INT, false, VERTEX_SIZE, JOINTS_OFFSET);
    // }

    // location = shader.getAttributeLocation('a_Weights');
    // if (location >= 0) {
    //     gl.vertexAttribPointer(location, 4, gl.FLOAT, false, VERTEX_SIZE, WEIGHTS_OFFSET);
    // }
}
