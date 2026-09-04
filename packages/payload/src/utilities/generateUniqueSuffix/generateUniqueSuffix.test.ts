import { generateUniqueSuffix } from './generateUniqueSuffix'; import assert from 'node:assert/strict';
assert.equal(generateUniqueSuffix("post", ["post", "post-1"]), "post-2");