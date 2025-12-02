
import { Test } from "./test.js";
import { glm, Vec3, Mat4, Quat } from "../glm.js";

Test.add('Quat', 'fromAngleAxis', (assert) => {
    let quat = Quat.fromAngleAxis(0.5, new Vec3(0.1, 0.2, 0.3));

    assert.arrayEqual(
        quat.values,
        [ 0.968912, 0.024740, 0.049481, 0.074221 ]
    );
});

Test.add('Quat', 'fromMatrix', (assert) => {
    let quat = Quat.fromMatrix(new Mat4([
         0.984086,  0.146276, -0.092213, 0.000000,
        -0.141379,  0.987758,  0.055288, 0.000000,
         0.099558, -0.040598,  0.993879, 0.000000,
         0.000000,  0.000000,  0.000000, 1.000000,
    ]));
    
    assert.arrayEqual(
        quat.values,
        [ 0.995706, 0.024075, 0.048149, 0.072224 ]
    );
});
