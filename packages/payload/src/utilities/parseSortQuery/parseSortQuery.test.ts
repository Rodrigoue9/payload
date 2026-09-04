import { parseSortQuery } from './parseSortQuery'; import assert from 'node:assert/strict';
assert.deepEqual(parseSortQuery("-createdAt,title"), { createdAt: -1, title: 1 });