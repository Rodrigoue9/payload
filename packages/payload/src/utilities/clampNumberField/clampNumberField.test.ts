import { clampNumberField } from './clampNumberField'; import assert from 'node:assert/strict';
assert.equal(clampNumberField(150, 0, 100), 100); assert.equal(clampNumberField(-5, 0, 100), 0);