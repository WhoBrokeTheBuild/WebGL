
import { gl, initWebGL } from "./gl.js";
import { Vec3, Quat, Vec2, Mat4 } from "./glm.js";
import { glTF2 } from "./gltf.js";
import { Shader } from "./shader.js";
import { Camera } from "./camera.js";

import { Test } from "./tests/test.js";
import "./tests/glm.js";

let targetFPS = 30;
window.onfocus = () => {
    targetFPS = 30;
    render();
}
window.onblur  = () => {
    targetFPS = 1; 
}

let frames = 0;
let lastFrameDelta = 0;
function watchFPS() {
    setInterval(() => {
        document.title = `WebGL ${frames} FPS (${lastFrameDelta})`;
        frames = 0;
    }, 1000);
}

/** @type {glTF2File} */
let gltfFile = null;

window.addEventListener('resize', () => {
    let canvas = document.getElementById('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

window.addEventListener('load', async () => {
    watchFPS();

    console.clear();

    // Test.verbose = true;
    Test.runAllTests();

    let canvas = document.getElementById('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    initWebGL(canvas);

    gl.clearColor(0.3, 0.3, 0.3, 1);

    gl.enable(gl.DEPTH_TEST);

    Shader.fromURLs('default.vert', 'default.frag');

    let camera = new Camera();

    render();
});

let angle = 0;
let rotating = true;

let renderTimeout = null;
function render() {
    clearTimeout(renderTimeout);

    let before = performance.now();

    let shader = Shader.getActiveShader();
    if (shader) {
        shader.bind();

        // clearInterval(interval);

        gl.viewport(0, 0, canvas.width, canvas.height);
        
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        if (gltfFile) {
            if (gltfFile.scenes.length > 0) {
                let scene = gltfFile.scenes[0];

                let camera = Camera.getActiveCamera();
                camera.setAspect(canvas.width / canvas.height);

                let matrix = Quat.fromEulerAngles(new Vec3(0, angle, 0)).matrix();
                scene.render(matrix);
            }
        }

    }

    if (rotating) {
        angle += 0.01;
    }

    ++frames;

    let after = performance.now();
    lastFrameDelta = after - before;

    let targetDeltaMS = (1.0 / targetFPS) * 1000;
    if (lastFrameDelta >= targetDeltaMS) {
        render();
    }
    else {
        renderTimeout = setTimeout(render, targetDeltaMS - lastFrameDelta);
    }
}

document.addEventListener('drop', async (e) => {
    e.preventDefault();

    let filePromises = [];
    let getFilesRecursive = async (entry) => {
        if (entry.isFile) {
            filePromises.push(new Promise((resolve, reject) => {
                entry.file((file) => {
                    resolve(file);
                }, () => {
                    reject();
                });
            }));
        }
        else if (entry.isDirectory) {
            await new Promise((resolve, reject) => {
                const reader = entry.createReader();
                reader.readEntries(async (entries) => {
                    for (let i = 0; i < entries.length; ++i) {
                        await getFilesRecursive(entries[i]);
                    }

                    resolve();
                });
            });
        }
    };

    for (let i = 0; i < e.dataTransfer.items.length; ++i) {
        let item = e.dataTransfer.items[i];

        let entry = item.webkitGetAsEntry(); // getAsEntry
        if (entry) {
            await getFilesRecursive(entry);
        }
    }

    /** @type {Array<File>} */
    let files = await Promise.all(filePromises);

    let modelFile = null;
    let assetFiles = [];
    for (let i in files) {
        let file = files[i];
        if (file.name.endsWith('.glb') || file.name.endsWith('.gltf')) {
            modelFile = file;
        }
        else {
            let isAssetFile = (
                file.name.endsWith('.bin') ||
                file.name.endsWith('.png') ||
                file.name.endsWith('.jpg') ||
                file.name.endsWith('.jpeg')
            );
            if (isAssetFile) {
                assetFiles.push(file);
            }
        }
    }

    glTF2.fromFile(modelFile, assetFiles).then(
        (fileOut) => {
            gltfFile = fileOut;
            console.log(fileOut);

            if (gltfFile.scenes.length > 0) {
                let scene = gltfFile.scenes[0];

                let position = scene.bounds.max.mul(new Vec3(2, 2, 2));
                let forward = scene.bounds.center.sub(position);

                let camera = Camera.getActiveCamera();
                camera.setPosition(position);
                camera.setForward(forward);
            }
        }
    );
});

document.addEventListener('dragover', (e) => {
    e.preventDefault();
});

let mouseDown = false;
document.addEventListener('mousedown', (e) => {
    e.preventDefault();
    mouseDown = true;
});

document.addEventListener('mouseup', (e) => {
    e.preventDefault();
    mouseDown = false;
});

document.addEventListener('mousemove', (e) => {
    e.preventDefault();
    if (mouseDown) {
        let delta = new Vec2(e.movementX / e.target.width, e.movementY / e.target.height);

        let camera = Camera.getActiveCamera();
        if (camera) {
            // let angles = camera.getOrientation().eulerAngles();
            // angles.x += delta.x * 0.01;
            // angles.y += delta.y * 0.01;
            // camera.setOrientation(Quat.fromEulerAngles(angles));

            let orientation = camera.getOrientation()
                .mul(Quat.fromAngleAxis(-delta.x, camera.getUp()))
                .mul(Quat.fromAngleAxis(-delta.y, camera.getRight()));

            camera.setOrientation(orientation);

            // let forward = camera.getForward();
            // forward = orientation.rotate(forward);
            // camera.setForward(forward);
        }
    }
});

document.addEventListener('mouseout', (e) => {
    e.preventDefault();
    mouseDown = false;
});

document.addEventListener('keydown', (e) => {
    e.preventDefault();

    let sensitivity = 0.1;

    let camera = Camera.getActiveCamera();
    if (camera) {

        switch (e.key) {
        case 'w':
            camera.setPosition(camera.getPosition().add(camera.getForward().mul(sensitivity)));
            break;
        case 'a':
            break;
        case 's':
            camera.setPosition(camera.getPosition().sub(camera.getForward().mul(sensitivity)));
            break;
        case 'd':
            break;

        case ' ':
            rotating = !rotating;
            break;
        }
    }
});
