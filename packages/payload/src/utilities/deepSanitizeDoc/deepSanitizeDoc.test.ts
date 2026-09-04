import { deepSanitizeDoc } from './deepSanitizeDoc'; import assert from 'node:assert/strict';
assert.deepEqual(deepSanitizeDoc({ id: 1, _id: "abc", name: "Doc" }), { id: 1, name: "Doc" });