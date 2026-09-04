import { isObjectEmpty } from './isObjectEmpty'; import assert from 'node:assert/strict';
assert.equal(isObjectEmpty({}), true); assert.equal(isObjectEmpty({ a: 1 }), false);