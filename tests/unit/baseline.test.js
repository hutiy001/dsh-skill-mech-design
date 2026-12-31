import test from 'node:test';import assert from 'node:assert/strict';import {fingerprint,freezeBaseline,compareBaseline} from '../../src/baseline.js';
test('fingerprint is key-order independent',()=>assert.equal(fingerprint({b:2,a:1}),fingerprint({a:1,b:2})));
test('changed input invalidates dependent evidence',()=>{const b=freezeBaseline({load:10});assert.equal(compareBaseline(b,{load:10}).changed,false);assert.equal(compareBaseline(b,{load:11}).staleEvidence,true);});
