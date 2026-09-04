import { generateDeterministicUuid } from './generateDeterministicUuid'; import assert from 'node:assert/strict';
assert.equal(generateDeterministicUuid("doc-1").length, 36);