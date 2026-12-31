import test from 'node:test';import assert from 'node:assert/strict';import {createDefect,closeDefect,reopenDefect} from '../../src/defects.js';
test('cannot close defect without verified evidence',()=>{const d=createDefect({id:'D-1',severity:'high'});assert.throws(()=>closeDefect(d,{id:'E-1',verified:false}));});
test('verified evidence closes and regression reopens',()=>{const d=createDefect({id:'D-1',severity:'high'});const c=closeDefect(d,{id:'E-1',verified:true});assert.equal(c.status,'verified');assert.equal(reopenDefect(c,'regression').status,'reopened');});
