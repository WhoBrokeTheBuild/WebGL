
import { Test } from "./test.js";
import { Vec3 } from "../glm.js";

Test.add('Vec3', 'zero', (assert) => {
    let vec = Vec3.zero();

    assert.equal(vec.x, 0);
    assert.equal(vec.y, 0);

    assert.equal(vec.values[0], 0);
    assert.equal(vec.values[1], 0);
});

Test.add('Vec3', 'copy', (assert) => {
    let vec1 = new Vec3(4, 5, 6);
    let vec2 = vec1.copy();

    assert.equal(vec2.x, vec1.x);
    assert.equal(vec2.y, vec1.y);

    // Ensure they don't point at the same underlying array
    vec2.x = 40;
    vec2.y = 50;

    assert.notEqual(vec2.x, vec1.x);
    assert.notEqual(vec2.y, vec1.y);
});

Test.add('Vec3', 'constructor', (assert) => {
    let vec = new Vec3(4, 5, 6);

    assert.equal(vec.x, 4);
    assert.equal(vec.y, 5);

    assert.equal(vec.values[0], 4);
    assert.equal(vec.values[1], 5);
});

Test.add('Vec3', 'length', (assert) => {
    let vec = new Vec3(4, 5, 6);

    assert.closeEnough(vec.length(), 8.774964);
});

Test.add('Vec3', 'length2', (assert) => {
    let vec = new Vec3(4, 5, 6);

    assert.closeEnough(vec.length2(), 77);
});

Test.add('Vec3', 'dot', (assert) => {
    let vec1 = new Vec3(4, 5, 6);
    let vec2 = new Vec3(0.4, 0.5, 0.6);

    assert.closeEnough(vec1.dot(vec2), 7.7);
});

Test.add('Vec3', 'normalize', (assert) => {
    let vec = new Vec3(4, 5, 6);
    
    vec = vec.normalize();
    assert.closeEnough(vec.x, 0.455842);
    assert.closeEnough(vec.y, 0.569802);
    assert.closeEnough(vec.z, 0.683763);
});

Test.add('Vec3', 'cross', (assert) => {
    let vec = new Vec3(4, 5, 6);
    vec = vec.cross(new Vec3(2, 3, -1));

    assert.closeEnough(vec.x, -23);
    assert.closeEnough(vec.y, 16);
    assert.closeEnough(vec.z, 2);
});