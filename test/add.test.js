const test = require('node:test'); const assert = require('node:assert'); const { add } = require('../src/add.js');
test('add', () => assert.equal(add(2, 2), 4));
