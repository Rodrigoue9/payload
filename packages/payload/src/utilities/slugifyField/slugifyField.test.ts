import { slugifyField } from './slugifyField'; import assert from 'node:assert/strict';
assert.equal(slugifyField("Payload CMS & Next.js!"), "payload-cms-next-js");