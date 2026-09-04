import { generateApiSecret } from './generateApiSecret'; import assert from 'node:assert/strict';
assert.equal(generateApiSecret(16).length, 32);