import { maskEmailAddress } from './maskEmailAddress'; import assert from 'node:assert/strict';
assert.equal(maskEmailAddress("john.doe@example.com"), "j******e@example.com");