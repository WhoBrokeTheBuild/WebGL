
import { Test } from "./test.js";
import { glm } from "../glm.js";

import "./Vec2.js";
import "./Vec3.js";
import "./Vec4.js";
import "./Mat4.js";
import "./Quat.js";

Test.add('glm', 'radians', (assert) => {
    assert.closeEnough(glm.radians(0),    0.000000);
    assert.closeEnough(glm.radians(10),   0.174533);
    assert.closeEnough(glm.radians(45),   0.785398);
    assert.closeEnough(glm.radians(70),   1.221730);
    assert.closeEnough(glm.radians(90),   1.570796);
    assert.closeEnough(glm.radians(180),  3.141593);
    assert.closeEnough(glm.radians(270),  4.712389);
    assert.closeEnough(glm.radians(360),  6.283185);
    assert.closeEnough(glm.radians(720), 12.566371);
});

Test.add('glm', 'degrees', (assert) => {
    assert.closeEnough(glm.degrees(Math.PI), 180);
    assert.closeEnough(glm.degrees(Math.PI * 0.25), 45);
    assert.closeEnough(glm.degrees(Math.PI * 0.50), 90);
    assert.closeEnough(glm.degrees(Math.PI * 2), 360);
    assert.closeEnough(glm.degrees(Math.PI * 4), 720);
});

Test.add('glm', 'clamp', (assert) => {
    assert.equal(glm.clamp( 0.0, 0.0, 1.0), 0.0);
    assert.equal(glm.clamp( 1.0, 0.0, 1.0), 1.0);
    assert.equal(glm.clamp( 0.5, 0.0, 1.0), 0.5);
    assert.equal(glm.clamp( 5.0, 0.0, 1.0), 1.0);
    assert.equal(glm.clamp(-5.0, 0.0, 1.0), 0.0);
});