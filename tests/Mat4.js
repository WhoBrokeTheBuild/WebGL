
import { Test } from "./test.js";
import { glm, Vec3, Mat4, Quat } from "../glm.js";
import { Transform } from "../transform.js";

Test.add('Mat4', 'identity', (assert) => {
    let mat = Mat4.identity();

    assert.arrayEqual(
        mat.values,
        [
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1,
        ]
    );
});

Test.add('Mat4', 'zero', (assert) => {
    let mat = Mat4.zero();

    assert.arrayEqual(
        mat.values,
        [
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0,
        ]
    );
});

Test.add('Mat4', 'copy', (assert) => {
    let mat1 = Mat4.identity();
    let mat2 = mat1.copy();

    assert.arrayEqual(mat1.values, mat2.values);

    mat2.values[0] = 10;
    mat2.values[3] = 10;
    mat2.values[8] = 10;
    mat2.values[9] = 10;
    mat2.values[15] = 10;

    // Ensure they don't point at the same underlying array
    assert.arrayNotEqual(mat1.values, mat2.values);
});

Test.add('Mat4', 'translate', (assert) => {
    let mat1 = Mat4.translate(new Vec3(1, 2, 3));
    let mat2 = Mat4.identity().translate(new Vec3(1, 2, 3));

    assert.arrayEqual(mat1.values, mat2.values);
    assert.arrayEqual(
        mat1.values,
        [
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            1, 2, 3, 1,
        ]
    );
});

Test.add('Mat4', 'rotate', (assert) => {
    let mat1 = Mat4.rotate(1.2, new Vec3(1, 2, 3));
    let mat2 = Mat4.identity().rotate(1.2, new Vec3(1, 2, 3));

    assert.arrayEqual(mat1.values, mat2.values);
    assert.arrayEqual(
        mat1.values,
        [
             0.407903, 0.838385, -0.361558, 0,
            -0.656201, 0.544541,  0.522373, 0,
             0.634833, 0.024177,  0.772270, 0,
            0, 0, 0, 1,
        ]
    );
});

Test.add('Mat4', 'scale', (assert) => {
    let mat1 = Mat4.scale(new Vec3(1, 2, 3));
    let mat2 = Mat4.identity().scale(new Vec3(1, 2, 3));

    assert.arrayEqual(mat1.values, mat2.values);
    assert.arrayEqual(
        mat1.values,
        [
            1, 0, 0, 0,
            0, 2, 0, 0,
            0, 0, 3, 0,
            0, 0, 0, 1,
        ]
    );
});

Test.add('Mat4', 'transpose', (assert) => {
    let mat = new Mat4([
        1,   2,  3,  4,
        5,   6,  7,  8,
        9,  10, 11, 12,
        13, 14, 15, 16,
    ])

    assert.arrayEqual(
        mat.transpose().values,
        [
            1, 5,  9, 13,
            2, 6, 10, 14,
            3, 7, 11, 15,
            4, 8, 12, 16,
        ]
    );
});

Test.add('Mat4', 'perspective', (assert) => {
    let mat = glm.perspective(glm.radians(45), 1.5, 0.001, 100.0);

    assert.arrayEqual(
        mat.values,
        [
            1.609476, 0.000000,  0.000000,  0.000000,
            0.000000, 2.414213,  0.000000,  0.000000,
            0.000000, 0.000000, -1.000010, -1.000000,
            0.000000, 0.000000, -0.001000,  0.000000,
        ]
    );
});

Test.add('Mat4', 'lookAt', (assert) => {
    let mat = glm.lookAt(
        new Vec3(1, 2, 3),
        new Vec3(4, 5, 6),
        new Vec3(0, 1, 0),
    );

    assert.arrayEqual(
        mat.values,
        [
            -0.707107, -0.408248, -0.577350, 0.000000,
             0.000000,  0.816497, -0.577350, 0.000000,
             0.707107, -0.408248, -0.577350, 0.000000,
            -1.414213, -0.000000,  3.464102, 1.000000,
        ]
    );
});

Test.add('Mat4', 'decompose', (assert) => {
    let trs1 = new Transform();
    trs1.position = new Vec3(1, 2, 3);
    trs1.orientation = Quat.fromEulerAngles(new Vec3(0.5, 1.0, 1.5));
    trs1.scale = new Vec3(0.1, 0.2, 0.3);

    // TODO: recompose() ?
    let mat = trs1.buildMatrix();
    assert.arrayEqual(mat.values, [ 
        0.003822, 0.053895, -0.084147, 0.000000,
        -0.169369, 0.092898, 0.051807, 0.000000,
        0.159138, 0.210809, 0.142248, 0.000000,
        1.000000, 2.000000, 3.000000, 1.000000,
    ]);

    let trs2 = mat.decompose();

    console.log('Position');
    assert.arrayEqual(trs2.position.values, trs1.position.values);

    console.log('Rotation');
    assert.arrayEqual(trs2.orientation.values, trs1.orientation.values);

    console.log('Scale');
    assert.arrayEqual(trs2.scale.values, trs1.scale.values);
});