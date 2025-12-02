
import { Test } from "./test.js";
import { Vec2 } from "../glm.js";

Test.add('Vec2', 'zero', (assert) => {
    let vec = Vec2.zero();

    assert.equal(vec.x, 0);
    assert.equal(vec.y, 0);

    assert.equal(vec.values[0], 0);
    assert.equal(vec.values[1], 0);
});

Test.add('Vec2', 'copy', (assert) => {
    let vec1 = new Vec2(4, 5);
    let vec2 = vec1.copy();

    assert.equal(vec2.x, vec1.x);
    assert.equal(vec2.y, vec1.y);

    // Ensure they don't point at the same underlying array
    vec2.x = 40;
    vec2.y = 50;

    assert.notEqual(vec2.x, vec1.x);
    assert.notEqual(vec2.y, vec1.y);
});

Test.add('Vec2', 'constructor', (assert) => {
    let vec = new Vec2(4, 5);

    assert.equal(vec.x, 4);
    assert.equal(vec.y, 5);

    assert.equal(vec.values[0], 4);
    assert.equal(vec.values[1], 5);
});

Test.add('Vec2', 'length', (assert) => {
    let vec = new Vec2(4, 5);

    assert.closeEnough(vec.length(), 6.403124);
});

Test.add('Vec2', 'length2', (assert) => {
    let vec = new Vec2(4, 5);

    assert.closeEnough(vec.length2(), 41);
});

Test.add('Vec2', 'dot', (assert) => {
    let vec1 = new Vec2(4, 5);
    let vec2 = new Vec2(0.4, 0.5);

    assert.closeEnough(vec1.dot(vec2), 4.1);
});

Test.add('Vec2', 'normalize', (assert) => {
    let vec = new Vec2(4, 5);
    
    vec = vec.normalize();
    assert.closeEnough(vec.x, 0.624695);
    assert.closeEnough(vec.y, 0.780868);
});