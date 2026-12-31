import test from 'node:test';import assert from 'node:assert/strict';import {transition,shouldStop} from '../../src/workflow.js';
test('nominal transitions',()=>{let s='input_review';for(const n of ['design','engineering_verification','independent_review','gate_review'])s=transition(s,n);assert.equal(s,'gate_review');});
test('illegal transitions rejected',()=>assert.throws(()=>transition('design','released')));
test('release requires all controls',()=>assert.throws(()=>transition('gate_review','released',{blockingDefects:0,gatesPassed:false,baselineCurrent:true})));
test('stop conditions',()=>{assert.ok(shouldStop({criticalOpen:true}));assert.ok(shouldStop({consecutiveOpenRounds:2}));assert.ok(shouldStop({revisionCount:3}));});
