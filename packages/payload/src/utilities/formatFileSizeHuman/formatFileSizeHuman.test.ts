import { formatFileSizeHuman } from './formatFileSizeHuman'; import assert from 'node:assert/strict';
assert.equal(formatFileSizeHuman(1048576), "1.0 MB");