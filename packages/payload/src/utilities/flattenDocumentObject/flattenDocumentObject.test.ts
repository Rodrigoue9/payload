import { flattenDocumentObject } from './flattenDocumentObject'; import assert from 'node:assert/strict';
assert.deepEqual(flattenDocumentObject({ a: { b: 1 } }), { "a.b": 1 });