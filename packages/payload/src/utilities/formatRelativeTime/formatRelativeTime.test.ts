import { formatRelativeTime } from './formatRelativeTime'; import assert from 'node:assert/strict';
const d = new Date(Date.now() - 300000); assert.equal(formatRelativeTime(d), "5m ago");