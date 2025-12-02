
import { gl } from "./gl.js";
import { Mat4, Quat, Vec3 } from "./glm.js";

import { Primitive } from "./primitive.js";
import { IndexArrayBuilder, VertexArrayBuilder } from "./vertex.js";
import { Material } from "./material.js";
import { Mesh } from "./mesh.js";
import { Bounds } from "./bounds.js";
import { Entity } from "./entity.js";
import { Scene } from "./scene.js";

const MAGIC      = 0x46546C67; // 'glTF'
const CHUNK_JSON = 0x4E4F534A; // 'JSON'
const CHUNK_BIN  = 0x004E4942; // 'BIN\0'

export class glTF2
{
    static fromURL(url) {
        return new Promise((resolve, reject) => {
            var xhr = new XMLHttpRequest();
            xhr.responseType = "arraybuffer";

            xhr.onload = () => {
                if (xhr.status === 200) {
                    let file = new glTF2(url, xhr.response);
                    resolve(file);
                }
                else {
                    reject();
                }
            };

            xhr.onerror = () => {
                reject();
            };

            console.log('Loading', url);
            xhr.open("GET", url);
            xhr.send();
        });
    }

    static fromFile(gltf, assets = []) {
        console.log(gltf, assets);

        let gltfPromise = new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = () => {
                resolve({ 'name': gltf.name, 'data': reader.result });
            };
            
            reader.onerror = () => reject();

            console.log('Loading glTF2 from', gltf.name);
            reader.readAsArrayBuffer(gltf);
        });

        let assetPromises = [];
        for (let i in assets) {
            let asset = assets[i];
            assetPromises.push(new Promise((resolve, reject) => {
                const reader = new FileReader();
                
                reader.onload = () => {
                    resolve({ 'name': asset.name, 'data': reader.result });
                };
                
                reader.onerror = () => reject();

                console.log('Loading asset from', asset.name);
                reader.readAsArrayBuffer(asset);
            }));
        };

        return new Promise(async (resolve, reject) => {
            let loadedGLTF = await gltfPromise;
            let loadedAssets = await Promise.all(assetPromises);
            
            let assetMap = {};
            for (let i in loadedAssets) {
                let asset = loadedAssets[i];
                assetMap[asset.name] = asset.data;
            }
            resolve(new glTF2(loadedGLTF.name, loadedGLTF.data, assetMap));
        });
    }

    /**
     * @param {String} filename
     * @param {ArrayBuffer} data
     */
    constructor(filename, data, assets = {}, mimeType = null) {
        this.filename = filename;

        this._json = null;

        /** @type {Array<ArrayBuffer>} */
        this._buffers = [];

        /** @type {Array<DataView>} */
        this._bufferViews = [];

        /** @type {Array<AccessorIterator>} */
        this._accessorIterators = [];

        /** @type {Array<Promise>} */
        this._imagePromises = [];

        /** @type {Array<WebGLTexture>} */
        this.textures = [];

        /** @type {Array<Material>} */
        this.materials = [];

        /** @type {Array<Mesh>} */
        this.meshes = [];

        /** @type {Array<Entity>} */
        this.entities = [];

        /** @type {Array<Scene>} */
        this.scenes = [];

        if (filename.endsWith('.glb') || mimeType == 'model/gltf-binary') {
            this.loadGLB(data);
        }
        else {
            this.loadGLTF(data, assets);
        }

        this.createBufferViews();

        this.createAccessorIterators();

        this.loadImages(assets);

        this.createTextures();

        this.createMaterials();

        this.createMeshes();

        this.createNodes();

        this.createScenes();
    }

    /**
     * @param {ArrayBuffer} data
     */
    loadGLB(data) {
        let view = new DataView(data);
        let offset = 0;

        // Header

        let magic = view.getUint32(offset, true);
        offset += 4;
        if (magic != MAGIC) {
            debugger;
        }

        let version = view.getUint32(offset, true);
        offset += 4;

        if (version != 2) {
            debugger;
        }

        let totalLength = view.getUint32(offset, true);
        offset += 4;

        // JSON Chunk

        let jsonChunkLength = view.getUint32(offset, true);
        offset += 4;

        let jsonChunkType = view.getUint32(offset, true);
        offset += 4;

        if (jsonChunkType != CHUNK_JSON) {
            debugger;
        }

        let jsonChunk = data.slice(offset, offset + jsonChunkLength);
        offset += jsonChunkLength;

        let jsonText = new TextDecoder().decode(jsonChunk);
        this._json = JSON.parse(jsonText);
        console.log(this._json);
        
        if ('asset' in this._json && 'generator' in this._json.asset) {
            console.log('Generated by', this._json.asset.generator);
        }


        // BIN Chunk (Optional)

        if (offset < totalLength) {
            let binChunkLength = view.getUint32(offset, true);
            offset += 4;

            let binChunkType = view.getUint32(offset, true);
            offset += 4;

            if (binChunkType != CHUNK_BIN) {
                debugger;
            }

            this._buffers.push(data.slice(offset, offset + binChunkLength));
        }
    }

    loadGLTF(data, assets = {}) {
        console.log(assets);

        let jsonText = new TextDecoder().decode(data);
        this._json = JSON.parse(jsonText);
        console.log(this._json);

        if ('buffers' in this._json) {
            for (let i in this._json.buffers) {
                let buffer = this._json.buffers[i];
                if (buffer.uri in assets) {
                    this._buffers.push(assets[buffer.uri]);
                }
                else {
                    debugger;
                }
            }
        }
    }

    createBufferViews() {
        if ('bufferViews' in this._json) {
            for (let i in this._json.bufferViews) {
                let info = this._json.bufferViews[i];

                this._bufferViews.push(
                    new DataView(
                        this._buffers[info.buffer],
                        info.byteOffset || 0,
                        info.byteLength
                    )
                );
            }
        }
    }

    createAccessorIterators() {
        if ('accessors' in this._json) {
            for (let i in this._json.accessors) {
                let info = this._json.accessors[i];
                
                let view = this._bufferViews[info.bufferView];
                if ('byteOffset' in info) {
                    view = new DataView(
                        view.buffer,
                        view.byteOffset + info.byteOffset,
                        view.byteLength - info.byteOffset
                    );
                }

                let normalized = info.normalized || false;
                
                let iterator = new AccessorIterator(view, info.count, info.type, info.componentType, normalized);
                this._accessorIterators.push(iterator);
            }
        }
    }

    loadImages(assets = {}) {
        if ('images' in this._json) {
            for (let i in this._json.images) {
                let info = this._json.images[i];

                let promise = new Promise((resolve, reject) => {
                    let image = new Image();
                    image.onload = () => resolve(image);
                    image.onerror = () => reject(image);

                    if (info.bufferView >= 0) {
                        let blob = new Blob([this._bufferViews[info.bufferView]], { type: info.mimeType });
                        image.src = URL.createObjectURL(blob);
                    }
                    else {
                        if (info.uri in assets) {
                            let blob = new Blob([assets[info.uri]]);
                            image.src = URL.createObjectURL(blob);
                        }
                        else {
                            image.src = info.uri;
                        }
                    }
                });

                this._imagePromises.push(promise);
            }
        }
    }

    createTextures() {
        if ('textures' in this._json) {
            for (let i in this._json.textures) {
                let info = this._json.textures[i];
                
                let sampler = { };
                if ('sampler' in info) {
                    sampler = this._json.samplers[info.sampler];
                }
                
                let minFilter = sampler.minFilter || gl.NEAREST;
                let magFilter = sampler.magFilter || gl.NEAREST;
                let wrapS     = sampler.wrapS     || gl.REPEAT;
                let wrapT     = sampler.wrapT     || gl.REPEAT;
                
                let texture = gl.createTexture();

                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, minFilter);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, magFilter);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT);

                this._imagePromises[info.source].then(
                    (image) => {
                        gl.bindTexture(gl.TEXTURE_2D, texture);
                        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

                        // TODO: Verify
                        // if (glm.powerOfTwo(image.width) && glm.powerOfTwo(image.height)) {
                            gl.generateMipmap(gl.TEXTURE_2D);
                        // }
                    }
                );

                this.textures.push(texture);
            }
        }
    }

    createMaterials() {
        if ('materials' in this._json) {
            for (let i in this._json.materials) {
                let info = this._json.materials[i];

                if (info.name == 'Dashboard') {
                    debugger;
                }

                let material = new Material();

                // TODO: .texCoord
                // TODO: Validation

                if ('normalTexture' in info) {
                    material.normalMap = this.textures[info.normalTexture.index];

                    if ('scale' in info.normalTexture) {
                        material.normalScale = info.normalTexture.scale;
                    }
                }

                if ('emissiveTexture' in info) {
                    material.emissiveMap = this.textures[info.emissiveTexture.index];
                }

                if ('emissiveFactor' in info) {
                    material.emissiveFactor = info.emissiveFactor;
                }

                if ('occlusionTexture' in info) {
                    material.occlusionMap = this.textures[info.occlusionTexture.index];

                    if ('strength' in info.occlusionTexture) {
                        material.occlusionStrength = info.occlusionTexture.strength;
                    }
                }

                if ('pbrMetallicRoughness' in info) {
                    if ('baseColorTexture' in info.pbrMetallicRoughness) {
                        material.baseColorMap = this.textures[info.pbrMetallicRoughness.baseColorTexture.index];
                    }

                    if ('baseColorFactor' in info.pbrMetallicRoughness) {
                        material.baseColorFactor = info.pbrMetallicRoughness.baseColorFactor;
                    }

                    if ('metallicFactor' in info.pbrMetallicRoughness) {
                        material.metallicFactor = info.pbrMetallicRoughness.metallicFactor;
                    }

                    if ('roughnessFactor' in info.pbrMetallicRoughness) {
                        material.roughnessFactor = info.pbrMetallicRoughness.roughnessFactor;
                    }

                    if ('metallicRoughnessTexture' in info.pbrMetallicRoughness) {
                        material.metallicRoughnessMap = this.textures[info.pbrMetallicRoughness.metallicRoughnessTexture.index];
                    }
                }
                
                this.materials.push(material);
            }
        }
    }

    createMeshes() {
        if ('meshes' in this._json) {
            for (let i in this._json.meshes) {
                let info = this._json.meshes[i];

                let bounds = new Bounds();
                let primitives = [];

                let before = performance.now();

                for (let j in info.primitives) {
                    let primitiveInfo = info.primitives[j];

                    let mode = primitiveInfo.mode || gl.TRIANGLES;

                    // TODO: Improve, move to AccessorIterator?
                    let positionAccessorInfo = this._json.accessors[primitiveInfo.attributes['POSITION']];
                    bounds.extend(new Vec3(...positionAccessorInfo.min));
                    bounds.extend(new Vec3(...positionAccessorInfo.max));

                    let getAccessorIterator = (name) => {
                        if (name in primitiveInfo.attributes) {
                            return this._accessorIterators[primitiveInfo.attributes[name]];
                        }

                        return new AccessorIterator();
                    }

                    let positions = getAccessorIterator('POSITION');
                    let normals   = getAccessorIterator('NORMAL');
                    let tangents  = getAccessorIterator('TANGENT');
                    let texCoords = getAccessorIterator('TEXCOORD_0');
                    let colors    = getAccessorIterator('COLOR_0');
                    let joints    = getAccessorIterator('JOINTS_0');
                    let weights   = getAccessorIterator('WEIGHTS_0');

                    let count = positions._count;
                    let vertexArrayBuilder = new VertexArrayBuilder(count);

                    for (let vertex = 0; vertex < vertexArrayBuilder.count; ++vertex) {
                        let position = positions.getVec4([null, null, null, 1]);
                        vertexArrayBuilder.setPosition(vertex, position);
                        positions.next();

                        // bounds.extend(new Vec3(...position));

                        let normal = normals.getVec4([0, 0, 0, 1]);
                        vertexArrayBuilder.setNormal(vertex, normal);
                        normals.next();

                        let tangent = tangents.getVec4([0, 0, 0, 1]);
                        vertexArrayBuilder.setTangent(vertex, tangent);
                        tangents.next();

                        let texCoord = texCoords.getVec2([0, 0]);
                        vertexArrayBuilder.setTexCoord(vertex, texCoord);
                        texCoords.next();

                        let color = colors.getVec4([1, 1, 1, 1]);
                        vertexArrayBuilder.setColor(vertex, color);
                        colors.next();

                        // let joint = joints.getUVec4([1, 1, 1, 1]);
                        // vertexArrayBuilder.setJoints(vertex, joint);
                        // joints.next();

                        // let weight = weights.getVec4([0, 0, 0, 0]);
                        // vertexArrayBuilder.setWeights(vertex, weight);
                        // weights.next();
                    }

                    positions.reset();
                    normals.reset();
                    tangents.reset();
                    texCoords.reset();
                    colors.reset();
                    joints.reset();
                    weights.reset();

                    let vertexArrayBuffer = vertexArrayBuilder.buffer;

                    let indexArrayBuilder = null;
                    let indexArrayBuffer = null;
                    if (primitiveInfo.indices >= 0) {

                        let indices = this._accessorIterators[primitiveInfo.indices];
                        
                        indexArrayBuilder = new IndexArrayBuilder(indices._count);

                        for (let index = 0; index < indexArrayBuilder.count; ++index) {
                            indexArrayBuilder.setIndex(index, indices.getUint32());
                            indices.next();
                        }
                        indices.reset();

                        count = indexArrayBuilder.count;
                        indexArrayBuffer = indexArrayBuilder.buffer;
                    }

                    if (tangents._count == -1) {
                        vertexArrayBuilder.calculateTangents(mode, indexArrayBuilder);
                    }

                    let material = Material.getDefaultMaterial();
                    if ('material' in primitiveInfo) {
                        material = this.materials[primitiveInfo.material];
                    }

                    let primitive = new Primitive(material, mode, count, vertexArrayBuffer, indexArrayBuffer);
                    primitives.push(primitive);
                }

                let after = performance.now();
                console.log('Loading', info.name, 'took', (after - before), 'ms');

                this.meshes.push(new Mesh(primitives, bounds));
            }
        }
    }

    createNodes() {
        if ('nodes' in this._json) {
            for (let i in this._json.nodes) {
                let info = this._json.nodes[i];
                let name = info.name || "";
                this.entities.push(new Entity(name));
            }

            for (let i in this._json.nodes) {
                let info = this._json.nodes[i];
                let entity = this.entities[i];

                if ('matrix' in info) {
                    entity.transform = new Mat4(info.matrix).decompose();
                }
                else {
                    if ('translation' in info) {
                        entity.transform.position = new Vec3(...info.translation);
                    }

                    if ('rotation' in info) {
                        console.log(info.rotation);
                        entity.transform.orientation = new Quat(
                            info.rotation[3],
                            info.rotation[0],
                            info.rotation[1],
                            info.rotation[2],
                        );
                    }

                    if ('scale' in info) {
                        entity.transform.scale = new Vec3(...info.scale);
                    }
                }

                if ('mesh' in info) {
                    entity.addMesh(this.meshes[info.mesh]);
                }

                if ('children' in info) {
                    for (let i in info.children) {
                        entity.addChild(this.entities[info.children[i]]);
                    }
                }
            }
        }
    }

    createScenes() {
        if ('scenes' in this._json) {
            for (let i in this._json.scenes) {
                let info = this._json.scenes[i];

                let scene = new Scene();
                this.scenes.push(scene);

                for (let j in info.nodes) {
                    scene.addChild(this.entities[info.nodes[j]]);
                }
            }
        }
    }
};

class AccessorIterator
{
    /**
     *
     * @param {Object} info
     * @param {DataView} view
     */
    constructor(view = null, count = -1, type = null, componentType = null, normalized = false) {
        this._view = view;
        this._count = count;

        // For reset()
        this._originalView = this._view;
        
        this._componentType = componentType;
        this._componentCount = -1;
        this._componentSize = 0;
        this._normalized = normalized;

        if (type) {
            switch (type) {
                case 'SCALAR':
                    this._componentCount = 1;
                    break;
    
                case 'VEC2':
                    this._componentCount = 2;
                    break;
    
                case 'VEC3':
                    this._componentCount = 3;
                    break;
    
                case 'VEC4':
                    this._componentCount = 4;
                    break;

                case 'MAT4':
                    this._componentCount = 4 * 4;
                    break;
                
                default:
                    debugger;
            }
        }

        if (componentType) {
            switch (componentType) {
                case gl.BYTE:
                case gl.UNSIGNED_BYTE:
                    this._componentSize = 1;
                    break;
            
                case gl.SHORT:
                case gl.UNSIGNED_SHORT:
                    this._componentSize = 2;
                    break;
            
                case gl.INT:
                case gl.UNSIGNED_INT:
                case gl.FLOAT:
                    this._componentSize = 4;
                    break;
                    
                default:
                    debugger;
            }
        }

        this._stride = this._componentCount * this._componentSize;
    }

    get count() {
        return this._count;
    }

    next() {
        if (this._view) {
            this._view = new DataView(
                this._view.buffer,
                this._view.byteOffset + this._stride,
                this._view.byteLength - this._stride
            );
        }
    }

    reset() {
        this._view = this._originalView;
    }

    getUint32(index = 0, defaultValue = 0) {
        if (index < this._componentCount) {
            let offset = index * this._componentSize;

            switch (this._componentType) {
                case gl.BYTE:
                    return this._view.getInt8(offset, true);
                case gl.UNSIGNED_BYTE:
                    return this._view.getUint8(offset, true);
                case gl.SHORT:
                    return this._view.getInt16(offset, true);
                case gl.UNSIGNED_SHORT:
                    return this._view.getUint16(offset, true);
                case gl.INT:
                    return this._view.getInt32(offset, true);
                case gl.UNSIGNED_INT:
                    return this._view.getUint32(offset, true);
                default:
                    debugger;
            }
        }

        return defaultValue;
    }

    getFloat(index, defaultValue = 0.0) {
        if (index < this._componentCount) {
            let offset = index * this._componentSize;
            if (this._normalized) {
                debugger;
            }
            else {
                switch (this._componentType) {
                    case gl.BYTE:
                        return this._view.getInt8(offset, true);
                    case gl.UNSIGNED_BYTE:
                        return this._view.getUint8(offset, true);
                    case gl.SHORT:
                        return this._view.getInt16(offset, true);
                    case gl.UNSIGNED_SHORT:
                        return this._view.getUint16(offset, true);
                    case gl.FLOAT:
                        return this._view.getFloat32(offset, true);
                    default:
                        debugger;
                }
            }
        }

        return defaultValue;
    }

    getVec4(defaultValue) {
        return [
            this.getFloat(0, defaultValue[0]),
            this.getFloat(1, defaultValue[1]),
            this.getFloat(2, defaultValue[2]),
            this.getFloat(3, defaultValue[3]),
        ];
    }

    getVec2(defaultValue) {
        return [
            this.getFloat(0, defaultValue[0]),
            this.getFloat(1, defaultValue[1]),
        ];
    }

    getUVec4(defaultValue) {
        return [
            this.getUint32(0, defaultValue[0]),
            this.getUint32(1, defaultValue[1]),
            this.getUint32(2, defaultValue[2]),
            this.getUint32(3, defaultValue[3]),
        ];
    }

};
