
import { glm } from "../glm.js";

export class Suite
{
    static suites = {};

    constructor(name) {
        this.name = name;
        this.tests = [];
    }

    addTest(test) {
        this.tests.push(test);
    }

    run() {
        for (let i = 0; i < this.tests.length; ++i) {
            let test = this.tests[i];

            console.log(`Running [${this.name}, ${test.name}]`);
            test.run();
        }
    }
};

export class Test
{
    static verbose = false;

    /**
     * @param {String} suiteName 
     * @param {String} testName 
     * @param {TestCallback} callback 
     */
    static add(suiteName, testName, callback) {
        if (!Suite.suites.hasOwnProperty(suiteName)) {
            Suite.suites[suiteName] = new Suite(suiteName);
        }

        let suite = Suite.suites[suiteName];
        suite.addTest(new Test(testName, callback));
    }

    static runAllTests() {
        for (let [name, suite] of Object.entries(Suite.suites)) {
            suite.run();
        }
    }

    constructor(name, callback) {
        this.name = name;
        this.callback = callback;
    }

    run() {
        this.callback(new Assert(this));
    }
};

/**
 * @callback TestCallback
 * @param {Assert} assert
 */

export class Assert
{
    constructor(test) {
        this.test = test;
    }

    equal(a, b) {
        if (a !== b) {
            console.error(`${a} !== ${b}`);
            return false;
        }

        if (Test.verbose) {
            console.log(`${a} === ${b}`);
        }

        return true;
    }

    notEqual(a, b) {
        if (a === b) {
            console.error(`${a} === ${b}`);
            return false;
        }

        if (Test.verbose) {
            console.log(`${a} !== ${b}`);
        }

        return true;
    }

    closeEnough(a, b) {
        if (!glm.almostEqual(a, b)) {
            console.error(`${a} != ${b} +/- ${glm.EPSILON}`);
            return false;
        }

        if (Test.verbose) {
            console.error(`${a} == ${b} +/- ${glm.EPSILON}`);
        }

        return true;
    }

    arrayEqual(a, b) {
        if (a.length != b.length) {
            console.error(`${a.length} != ${b.length} (length)`);
            return false;
        }

        for (let i = 0; i < a.length; ++i) {
            if (!glm.almostEqual(a[i], b[i])) {
                console.error(`${a[i]} != ${b[i]} at index ${i}`);
                return false;
            }

            if (Test.verbose) {
                console.info(`${a[i]} == ${b[i]} at index ${i}`);
            }
        }

        return true;
    }

    arrayNotEqual(a, b) {
        if (a.length != b.length) {
            if (Test.verbose) {
                console.info(`${a.length} != ${b.length} (length)`);
            }

            return true;
        }

        let equal = true;
        for (let i = 0; i < a.length; ++i) {
            if (glm.almostEqual(a[i], b[i])) {
                equal = false;
            }
            else {
                if (Test.verbose) {
                    console.info(`${a[i]} != ${b[i]} at index ${i}`);
                }
            }
        }

        if (equal) {
            console.error('arrays are equal');
            return false;
        }

        return true;
    }
}