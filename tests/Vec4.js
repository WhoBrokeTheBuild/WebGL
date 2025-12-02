
import { Test } from "./test.js";
import { Vec4 } from "../glm.js";

Test.add('Vec4', 'zero', (assert) => {
    let vec = Vec4.zero();

    assert.equal(vec.x, 0);
    assert.equal(vec.y, 0);

    assert.equal(vec.values[0], 0);
    assert.equal(vec.values[1], 0);
});

Test.add('Vec4', 'copy', (assert) => {
    let vec1 = new Vec4(4, 5, 6, 7);
    let vec2 = vec1.copy();

    assert.equal(vec2.x, vec1.x);
    assert.equal(vec2.y, vec1.y);

    // Ensure they don't point at the same underlying array
    vec2.x = 40;
    vec2.y = 50;

    assert.notEqual(vec2.x, vec1.x);
    assert.notEqual(vec2.y, vec1.y);
});

Test.add('Vec4', 'constructor', (assert) => {
    let vec = new Vec4(4, 5, 6, 7);

    assert.equal(vec.x, 4);
    assert.equal(vec.y, 5);

    assert.equal(vec.values[0], 4);
    assert.equal(vec.values[1], 5);
});

Test.add('Vec4', 'length', (assert) => {
    let vec = new Vec4(4, 5, 6, 7);

    assert.closeEnough(vec.length(), 11.224972);
});

Test.add('Vec4', 'length2', (assert) => {
    let vec = new Vec4(4, 5, 6, 7);

    assert.closeEnough(vec.length2(), 126);
});

Test.add('Vec4', 'dot', (assert) => {
    let vec1 = new Vec4(4, 5, 6, 7);
    let vec2 = new Vec4(0.4, 0.5, 0.6, 0.7);

    assert.closeEnough(vec1.dot(vec2), 12.6);
});

Test.add('Vec4', 'normalize', (assert) => {
    let vec = new Vec4(4, 5, 6, 7);
    
    vec = vec.normalize();
    assert.closeEnough(vec.x, 0.356348);
    assert.closeEnough(vec.y, 0.445435);
    assert.closeEnough(vec.z, 0.534522);
    assert.closeEnough(vec.w, 0.623609);
});
