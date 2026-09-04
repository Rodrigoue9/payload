import { unflattenDocumentObject } from './unflattenDocumentObject'; import assert from 'node:assert/strict';
assert.deepEqual(unflattenDocumentObject({ "a.b": 1 }), { a: { b: 1 } });