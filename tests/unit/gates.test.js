import test from 'node:test';import assert from 'node:assert/strict';import {evaluateGate,canRelease} from '../../src/gates.js';
test('required unknown check is pending',()=>assert.equal(evaluateGate({id:'G2',checks:[{id:'x',required:true,status:'pending'}]}).status,'pending'));
test('blocking check fails',()=>assert.equal(evaluateGate({id:'G3',checks:[{id:'x',blocking:true,status:'pending'}]}).status,'fail'));
test('release needs five gates',()=>assert.equal(canRelease(Array.from({length:5},(_,i)=>({id:'G'+(i+1),status:'pass'})),[],true),true));
