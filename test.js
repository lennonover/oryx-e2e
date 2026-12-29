const assert = require('node:assert');
const { add } = require('./calc.js');
assert.strictEqual(add(2, 3), 5);
assert.strictEqual(add(-1, 4), 3);
console.log('PASS');
