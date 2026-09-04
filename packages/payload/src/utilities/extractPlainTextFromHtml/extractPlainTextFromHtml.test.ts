import { extractPlainTextFromHtml } from './extractPlainTextFromHtml'; import assert from 'node:assert/strict';
assert.equal(extractPlainTextFromHtml("<h1>Hello</h1> <p>World</p>"), "Hello World");