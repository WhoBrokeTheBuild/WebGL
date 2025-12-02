
import { gl } from "./gl.js";

export class Shader
{
    static _activeShader = null;
    
    /** @type {Shader} */
    static getActiveShader() {
        return Shader._activeShader;
    }

    static fromURLs(vertexURL, fragmentURL) {
        let getSource = (url) => {
            return new Promise((resolve, reject) => {
                let xhr = new XMLHttpRequest();
                // xhr.responseType

                xhr.onload = () => {
                    if (xhr.status === 200) {
                        resolve(xhr.response);
                    }
                    else {
                        reject();
                    }
                };
    
                xhr.onerror = reject;
    
                console.log('Loading', url);
                xhr.open('GET', url);
                xhr.send();
            });
        };

        return new Promise(async (resolve, reject) => {
            Promise.all([
                getSource(vertexURL),
                getSource(fragmentURL)
            ])
            .catch(reject)
            .then((sources) => {
                resolve(new Shader(sources[0], sources[1]));
            });
        });
    }

    constructor(vertexSource, fragmentSource)
    {
        let vertexShader = gl.createShader(gl.VERTEX_SHADER);
        gl.shaderSource(vertexShader, vertexSource);
        gl.compileShader(vertexShader);
        let infoLog = gl.getShaderInfoLog(vertexShader);
        if (infoLog.length > 0) {
            console.log(infoLog);
        }

        let fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
        gl.shaderSource(fragmentShader, fragmentSource);
        gl.compileShader(fragmentShader);
        infoLog = gl.getShaderInfoLog(fragmentShader);
        if (infoLog.length > 0) {
            console.log(infoLog);
        }

        this._program = gl.createProgram();
        gl.attachShader(this._program, vertexShader);
        gl.attachShader(this._program, fragmentShader);
        gl.linkProgram(this._program);
        infoLog = gl.getProgramInfoLog(this._program);
        if (infoLog.length > 0) {
            console.log(infoLog);
        }

        this.uniformLocations = {};
        this.attributeLocations = {};

        if (Shader._activeShader == null) {
            Shader._activeShader = this;
        }
    }

    get locations() {
        return this.uniformLocations;
    }

    get glProgram() {
        return this._program;
    }

    getAttributeLocation(name) {
        if (this.attributeLocations.hasOwnProperty(name)) {
            return this.attributeLocations[name];
        }

        // console.log('Caching', name);

        let location = gl.getAttribLocation(this._program, name);
        this.attributeLocations[name] = location;

        if (location >= 0) {
            this.bind();
            gl.enableVertexAttribArray(location);
        }

        return location;
    }

    getUniformLocation(name) {
        if (this.uniformLocations.hasOwnProperty(name)) {
            return this.uniformLocations[name];
        }

        // console.log('Caching', name);
        
        let location = gl.getUniformLocation(this._program, name);
        this.uniformLocations[name] = location;
        return location;
    }

    bind() {
        gl.useProgram(this._program);
    }
};