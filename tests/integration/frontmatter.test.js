import test from 'node:test';import assert from 'node:assert/strict';import {parseFrontmatter} from '../../index.js';
test('folded multiline description supported',()=>assert.match(parseFrontmatter('---\nname: x\ndescription: >-\n  first line\n  second line\n---\nBody').description,/first line second line/));
test('missing description rejected',()=>assert.throws(()=>parseFrontmatter('---\nname: x\n---\nBody')));
